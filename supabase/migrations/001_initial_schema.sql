-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id SERIAL PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  age INTEGER,
  gender TEXT,
  height INTEGER NOT NULL,
  height_unit TEXT DEFAULT 'cm',
  target_weight DECIMAL,
  starting_weight DECIMAL,
  weight_unit TEXT DEFAULT 'kg',
  ideal_weight_range JSONB, -- {min: number, max: number}
  calorie_goal INTEGER,
  joined_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  subscription JSONB, -- {plan: text, expiry_date: timestamp}
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bmi_entries table
CREATE TABLE IF NOT EXISTS bmi_entries (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES user_profiles(user_id) ON DELETE CASCADE,
  date TIMESTAMP WITH TIME ZONE NOT NULL,
  weight DECIMAL NOT NULL,
  unit TEXT NOT NULL,
  bmi DECIMAL NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_bmi_entries_user_id ON bmi_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_bmi_entries_date ON bmi_entries(date DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers
CREATE TRIGGER update_user_profiles_updated_at 
    BEFORE UPDATE ON user_profiles 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bmi_entries_updated_at 
    BEFORE UPDATE ON bmi_entries 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();