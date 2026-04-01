
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { BMIEntry, WeightUnit, BMIStatus, UserProfile, isPremiumUser } from './types';
import { supabase } from './services/supabaseClient';
import { getUserProfile, getBMIEEntries, updateUserProfile, addBMIEEntry, deleteBMIEEntry } from './services/supabaseService';
import Home from './pages/Home';
import Trends from './pages/Trends';
import Onboarding from './pages/Onboarding';
import Settings from './pages/Settings';
import Analysis from './pages/Analysis';
import Share from './pages/Share';
import IdealWeight from './pages/IdealWeight';
import CalorieCalculator from './pages/CalorieCalculator';
import BMICalculator from './pages/BMICalculator';
import Tools from './pages/Tools';
import Navigation from './components/Navigation';
import SplashScreen from './components/SplashScreen';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import Auth from './pages/Auth';
import Premium from './pages/Premium';
import BodyComposition from './pages/BodyComposition';
import { getHealthTip } from './services/geminiService';

const App: React.FC = () => {
  const [dailyTip, setDailyTip] = useState('Drinking water before meals can help maintain a healthy weight.');
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);
  const [showAuth, setShowAuth] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // If no saved theme, check system preference (matches index.html script)
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [preferredUnit, setPreferredUnit] = useState<WeightUnit>(() => (localStorage.getItem('preferredUnit') as WeightUnit) || WeightUnit.KG);

  // Persistence: Profile (try Supabase first, fallback to localStorage)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('bodycheck_profile');
    return saved ? JSON.parse(saved) : {
      name: 'User',
      height: 178,
      heightUnit: 'cm',
      targetWeight: 68,
      startingWeight: 75.2
    };
  });

  // Persistence: Entries (try Supabase first, fallback to localStorage)
  const [entries, setEntries] = useState<BMIEntry[]>(() => {
    const saved = localStorage.getItem('bodycheck_entries');
    return saved ? JSON.parse(saved) : [];
  });

  // State for whether we're using Supabase or localStorage
  const [usingSupabase, setUsingSupabase] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // Splash Screen States
  const [showSplash, setShowSplash] = useState(true);
  const [splashExiting, setSplashExiting] = useState(false);

  useEffect(() => {
    // Dark Mode Class Toggle
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Persist profile to localStorage (fallback)
    localStorage.setItem('bodycheck_profile', JSON.stringify(profile));

    // If using Supabase, also update remote
    if (usingSupabase && userId) {
      updateUserProfile(userId, profile);
    }
  }, [profile, usingSupabase, userId]);

  useEffect(() => {
    // Persist entries to localStorage (fallback)
    localStorage.setItem('bodycheck_entries', JSON.stringify(entries));

    // If using Supabase, entries are updated individually
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('preferredUnit', preferredUnit);
  }, [preferredUnit]);

  useEffect(() => {
    // Initialize Supabase session and load data
    const initializeSupabase = async () => {
      try {
        // Check if Supabase environment variables are available
        if (process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY) {
          // Get session to see if user is logged in
          const { data: { session }, error } = await supabase.auth.getSession();

          if (error) {
            console.error('Error getting session:', error);
          }

          if (session) {
            setUserId(session.user.id);
            setUsingSupabase(true);

            // Load profile and entries from Supabase
            const supabaseProfile = await getUserProfile(session.user.id);
            if (supabaseProfile) {
              setProfile(supabaseProfile);
            }

            const supabaseEntries = await getBMIEEntries(session.user.id);
            if (supabaseEntries.length > 0) {
              setEntries(supabaseEntries);
            }
          } else {
            // No session, continue with localStorage
            setUsingSupabase(false);
          }
        } else {
          // No Supabase config, continue with localStorage
          setUsingSupabase(false);
        }
      } catch (error) {
        console.error('Error initializing Supabase:', error);
        setUsingSupabase(false);
      }

      const timer = setTimeout(() => {
        setSplashExiting(true);
        setTimeout(() => {
          setShowSplash(false);
        }, 700);
      }, 2500);

      const hasCompletedOnboarding = localStorage.getItem('bodycheck_onboarding_complete');
      const hasCompletedAuth = localStorage.getItem('bodycheck_auth_complete');

      setShowOnboarding(!hasCompletedOnboarding);
      if (hasCompletedOnboarding && !hasCompletedAuth) {
        setShowAuth(true);
      }

      if (entries.length === 0) {
        const mockEntries: BMIEntry[] = [
          { id: '1', date: new Date('2023-10-12T08:45:00').toISOString(), weight: 72.5, unit: WeightUnit.KG, bmi: 23.1, status: BMIStatus.NORMAL },
          { id: '2', date: new Date('2023-10-05T09:12:00').toISOString(), weight: 74.0, unit: WeightUnit.KG, bmi: 23.6, status: BMIStatus.NORMAL },
          { id: '3', date: new Date('2023-09-28T07:30:00').toISOString(), weight: 75.2, unit: WeightUnit.KG, bmi: 24.1, status: BMIStatus.NORMAL },
        ];
        setEntries(mockEntries);
      }

      fetchInitialTip(entries[0]?.bmi || 23.1, entries[0]?.status || BMIStatus.NORMAL);

      return () => clearTimeout(timer);
    };

    initializeSupabase();
  }, []);

  const fetchInitialTip = async (bmi: number, status: BMIStatus) => {
    const tip = await getHealthTip(bmi, status, profile);
    setDailyTip(tip);
  };

  const calculateBMI = (weight: number, heightCm: number) => {
    const heightM = heightCm / 100;
    return weight / (heightM * heightM);
  };

  const getBMIStatus = (bmi: number): BMIStatus => {
    if (bmi < 18.5) return BMIStatus.UNDERWEIGHT;
    if (bmi < 25) return BMIStatus.NORMAL;
    if (bmi < 30) return BMIStatus.OVERWEIGHT;
    return BMIStatus.OBESE;
  };

  const addEntry = useCallback(async (weight: number, unit: WeightUnit, ethnicity?: string, waistCircumference?: number): Promise<BMIEntry> => {
    let weightKg = weight;
    if (unit === WeightUnit.LBS) {
      weightKg = weight * 0.453592;
    }

    const bmiValue = calculateBMI(weightKg, profile.height);
    const status = getBMIStatus(bmiValue);

    const newEntry: BMIEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      weight,
      unit,
      bmi: bmiValue,
      status,
      ethnicity,
      waistCircumference
    };

    // Add to state
    setEntries(prev => [newEntry, ...prev]);

    // Persist to Supabase if available, otherwise localStorage
    if (usingSupabase && userId) {
      const supabaseEntry = await addBMIEEntry(userId, newEntry);
      if (supabaseEntry) {
        // Update state with the Supabase-generated ID
        setEntries(prev => [supabaseEntry, ...prev.slice(1)]);
      }
    } else {
      // Fallback to localStorage
      localStorage.setItem('bodycheck_entries', JSON.stringify([newEntry, ...entries]));
    }

    const tip = await getHealthTip(bmiValue, status, profile);
    setDailyTip(tip);
    return newEntry;
  }, [profile.height, usingSupabase, userId, entries, profile]);

  const handleUpgrade = (plan: 'monthly' | 'quarterly' | 'lifetime') => {
    const expiry = new Date();
    if (plan === 'monthly') {
      expiry.setDate(expiry.getDate() + 30);
    } else if (plan === 'quarterly') {
      expiry.setDate(expiry.getDate() + 90);
    } else {
      // Lifetime: set to a very far date or handle as null
      expiry.setFullYear(expiry.getFullYear() + 100);
    }

    const newProfile = {
      ...profile,
      subscription: {
        plan,
        expiryDate: expiry.toISOString()
      }
    };

    setProfile(newProfile);

    // Persist to Supabase if available, otherwise localStorage
    if (usingSupabase && userId) {
      updateUserProfile(userId, newProfile);
    } else {
      localStorage.setItem('bodycheck_profile', JSON.stringify(newProfile));
    }
  };

  const deleteEntry = (id: string) => {
    if (window.confirm('Delete this entry?')) {
      // Update state
      setEntries(prev => prev.filter(e => e.id !== id));

      // Persist to Supabase if available, otherwise localStorage
      if (usingSupabase && userId) {
        deleteBMIEEntry(userId, id);
        localStorage.setItem('bodycheck_entries', JSON.stringify(entries.filter(e => e.id !== id)));
      } else {
        localStorage.setItem('bodycheck_entries', JSON.stringify(entries.filter(e => e.id !== id)));
      }
    }
  };

  const handleRefreshTip = async () => {
    const currentBMI = entries[0]?.bmi || 23.1;
    const currentStatus = entries[0]?.status || BMIStatus.NORMAL;
    const tip = await getHealthTip(currentBMI, currentStatus, profile);
    setDailyTip(tip);
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('bodycheck_onboarding_complete', 'true');
    setShowOnboarding(false);
    setShowAuth(true);
  };

  const handleAuthComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);

    // Persist to Supabase if available, otherwise localStorage
    if (usingSupabase && userId) {
      updateUserProfile(userId, { ...newProfile, joinedDate: new Date().toISOString() });
    } else {
      localStorage.setItem('bodycheck_profile', JSON.stringify({ ...newProfile, joinedDate: new Date().toISOString() }));
    }

    localStorage.setItem('bodycheck_auth_complete', 'true');
    setShowAuth(false);
  };

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  // Count entries from the last 7 days for free tier limit (3 logs per week)
  const entriesThisWeek = entries.filter(e => {
    const entryDate = new Date(e.date);
    const now = new Date();
    const diff = now.getTime() - entryDate.getTime();
    return diff <= 7 * 24 * 60 * 60 * 1000; // 7 days
  }).length;

  if (showOnboarding === null) return null;

  return (
    <HashRouter>
      <div className="max-w-md mx-auto min-h-screen relative overflow-x-hidden bg-[#F8FBFE] dark:bg-slate-900 transition-colors">
        {showSplash && <SplashScreen isExiting={splashExiting} />}

        {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}
        {showAuth && <Auth onComplete={handleAuthComplete} />}

        <Routes>
          <Route path="/" element={
            <PageTransition>
              <Home
                entries={entries}
                dailyTip={dailyTip}
                profile={profile}
                unitSystem={preferredUnit}
                onRefreshTip={handleRefreshTip}
              />
            </PageTransition>
          } />
          <Route path="/analysis" element={
            <PageTransition>
              <Analysis profile={profile} />
            </PageTransition>
          } />
          <Route path="/trends" element={
            <PageTransition>
              <Trends entries={entries} onDeleteEntry={deleteEntry} isPremium={isPremiumUser(profile)} />
            </PageTransition>
          } />
          <Route path="/share" element={
            <PageTransition>
              <Share />
            </PageTransition>
          } />
          <Route path="/ideal-weight" element={
            <PageTransition>
              <IdealWeight unitSystem={preferredUnit} profile={profile} onUpdateProfile={setProfile} />
            </PageTransition>
          } />
          <Route path="/calories" element={
            <PageTransition>
              <CalorieCalculator unitSystem={preferredUnit} profile={profile} onUpdateProfile={setProfile} isPremium={isPremiumUser(profile)} />
            </PageTransition>
          } />
          <Route path="/body-composition" element={
            <PageTransition>
              <BodyComposition unitSystem={preferredUnit} profile={profile} isPremium={isPremiumUser(profile)} />
            </PageTransition>
          } />
          <Route path="/bmi-calculator" element={
            <PageTransition>
              <BMICalculator
                onAddEntry={addEntry}
                unitSystem={preferredUnit}
                isPremium={isPremiumUser(profile)}
                entryCount={entriesThisWeek}
              />
            </PageTransition>
          } />
          <Route path="/premium" element={
            <PageTransition>
              <Premium onUpgrade={handleUpgrade} />
            </PageTransition>
          } />
          <Route path="/tools" element={
            <PageTransition>
              <Tools profile={profile} />
            </PageTransition>
          } />
          <Route path="/profile" element={
            <PageTransition>
              <Settings
                profile={profile}
                onUpdateProfile={setProfile}
                isDarkMode={isDarkMode}
                onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
                unitSystem={preferredUnit}
                onToggleUnitSystem={() => setPreferredUnit(prev => prev === WeightUnit.KG ? WeightUnit.LBS : WeightUnit.KG)}
                onClearData={clearData}
              />
            </PageTransition>
          } />
        </Routes>

        {!showOnboarding && !showAuth && <Navigation />}
        {!showOnboarding && !showAuth && <ScrollToTop />}
      </div>
    </HashRouter>
  );
};

export default App;
