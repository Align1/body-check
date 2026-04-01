import { supabase } from './supabaseClient';
import { BMIEntry, UserProfile } from '../types';

// Supabase operations for user profile
export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Error fetching user profile:', error);
      return null;
    }

    return data as UserProfile;
  } catch (error) {
    console.error('Unexpected error fetching user profile:', error);
    return null;
  }
};

export const updateUserProfile = async (userId: string, profile: UserProfile): Promise<UserProfile | null> => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .upsert(
        { ...profile, user_id: userId },
        { onConflict: 'user_id' }
      );

    if (error) {
      console.error('Error updating user profile:', error);
      return null;
    }

    return data as UserProfile;
  } catch (error) {
    console.error('Unexpected error updating user profile:', error);
    return null;
  }
};

// Supabase operations for BMI entries
export const getBMIEEntries = async (userId: string): Promise<BMIEntry[]> => {
  try {
    const { data, error } = await supabase
      .from('bmi_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching BMI entries:', error);
      return [];
    }

    return data as BMIEntry[];
  } catch (error) {
    console.error('Unexpected error fetching BMI entries:', error);
    return [];
  }
};

export const addBMIEEntry = async (userId: string, entry: BMIEntry): Promise<BMIEntry | null> => {
  try {
    const { data, error } = await supabase
      .from('bmi_entries')
      .insert([{ ...entry, user_id: userId }])
      .select()
      .single();

    if (error) {
      console.error('Error adding BMI entry:', error);
      return null;
    }

    return data as BMIEntry;
  } catch (error) {
    console.error('Unexpected error adding BMI entry:', error);
    return null;
  }
};

export const updateBMIEEntry = async (userId: string, entryId: string, entry: Partial<BMIEntry>): Promise<BMIEntry | null> => {
  try {
    const { data, error } = await supabase
      .from('bmi_entries')
      .update(entry)
      .eq('id', entryId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating BMI entry:', error);
      return null;
    }

    return data as BMIEntry;
  } catch (error) {
    console.error('Unexpected error updating BMI entry:', error);
    return null;
  }
};

export const deleteBMIEEntry = async (userId: string, entryId: string): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('bmi_entries')
      .delete()
      .eq('id', entryId)
      .eq('user_id', userId);

    if (error) {
      console.error('Error deleting BMI entry:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error deleting BMI entry:', error);
    return false;
  }
};

// Authentication functions
export const signInWithGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
  
  if (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }
  
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  
  if (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

export const getCurrentUser = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user || null;
};