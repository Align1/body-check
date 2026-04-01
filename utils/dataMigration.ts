import { supabase } from '../services/supabaseClient';
import { BMIEntry, UserProfile } from '../types';

// Migrate data from localStorage to Supabase when user first signs in
export const migrateUserData = async (userId: string) => {
  try {
    // Check if user already has data in Supabase
    const { data: existingProfile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (existingProfile) {
      // User already has data in Supabase, no need to migrate
      return false;
    }

    // Get data from localStorage
    const localStorageProfile = localStorage.getItem('bodycheck_profile');
    const localStorageEntries = localStorage.getItem('bodycheck_entries');

    let profile: UserProfile | null = null;
    let entries: BMIEntry[] = [];

    // Parse profile data
    if (localStorageProfile) {
      profile = JSON.parse(localStorageProfile);
    }

    // Parse entries data
    if (localStorageEntries) {
      entries = JSON.parse(localStorageEntries);
    }

    // If no data to migrate, return
    if (!profile && entries.length === 0) {
      return false;
    }

    // Insert/update profile in Supabase
    if (profile) {
      await supabase.from('user_profiles').upsert({
        user_id: userId,
        name: profile.name,
        email: profile.email,
        age: profile.age,
        gender: profile.gender,
        height: profile.height,
        height_unit: profile.heightUnit,
        target_weight: profile.targetWeight,
        starting_weight: profile.startingWeight,
        weight_unit: profile.weightUnit,
        ideal_weight_range: profile.idealWeightRange,
        calorie_goal: profile.calorieGoal,
        joined_date: profile.joinedDate,
        subscription: profile.subscription,
      });
    }

    // Insert entries in Supabase
    if (entries.length > 0) {
      const entriesToInsert = entries.map(entry => ({
        ...entry,
        user_id: userId
      }));

      await supabase.from('bmi_entries').insert(entriesToInsert);
    }

    console.log(`Data migration completed for user ${userId}`);
    return true;
  } catch (error) {
    console.error('Error migrating user data:', error);
    return false;
  }
};

// Clean up localStorage after successful migration
export const cleanupLocalStorage = () => {
  localStorage.removeItem('bodycheck_profile');
  localStorage.removeItem('bodycheck_entries');
  console.log('Local storage cleaned up after migration');
};