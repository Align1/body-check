import { supabase } from '../services/supabaseClient';

// Listen for auth changes and update the app accordingly
export const setupAuthListener = (onAuthChange: (user: any) => void) => {
  // Get initial session
  supabase.auth.getSession().then(({ data: { session } }) => {
    onAuthChange(session?.user || null);
  });

  // Set up auth state listener
  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      onAuthChange(session?.user || null);
    }
  );

  // Return unsubscribe function
  return () => {
    subscription.unsubscribe();
  };
};

// Get current user
export const getCurrentUser = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user || null;
};