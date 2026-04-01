
export enum WeightUnit {
  KG = 'kg',
  LBS = 'lbs'
}

export enum BMIStatus {
  UNDERWEIGHT = 'Underweight',
  NORMAL = 'Normal Weight',
  OVERWEIGHT = 'Overweight',
  OBESE = 'Obese'
}

export interface BMIEntry {
  id: string;
  date: string;
  weight: number;
  unit: WeightUnit;
  bmi: number;
  status: BMIStatus;
  ethnicity?: string;
  waistCircumference?: number;
}

export interface UserProfile {
  name: string;
  email?: string;
  age?: number;
  gender?: string;
  ethnicity?: 'Caucasian' | 'African' | 'Asian' | 'Hispanic' | 'Other';
  height: number; // in cm
  heightUnit: 'cm' | 'ft-in';
  waistCircumference?: number; // in cm
  targetWeight?: number;
  startingWeight?: number;
  weightUnit?: WeightUnit;
  idealWeightRange?: { min: number; max: number };
  calorieGoal?: number;
  joinedDate?: string; // ISO date string
  subscription?: {
    plan: 'free' | 'monthly' | 'quarterly' | 'lifetime';
    expiryDate?: string;
  };
}

// Helper function to check if user has premium access
export const isPremiumUser = (profile?: UserProfile): boolean => {
  return !!profile?.subscription && profile.subscription.plan !== 'free';
};
