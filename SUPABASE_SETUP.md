# Supabase Integration for BodyCheck App

This document explains how to set up and use Supabase for the BodyCheck health tracking application.

## Prerequisites

1. Install the Supabase CLI:
   ```bash
   # For Windows (using PowerShell)
   irm https://cli.supabase.com/install.ps1 | iex
   ```

2. Create a Supabase project at [supabase.com](https://supabase.com)

## Configuration

1. Get your project URL and anon key from your Supabase dashboard
2. Update the `.env.local` file with your credentials:
   ```
   GEMINI_API_KEY=your_gemini_key
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

## Database Schema

The application uses two main tables:

### 1. user_profiles
Stores user profile information:
- `user_id`: Unique identifier for the user
- `name`: User's name
- `email`: User's email
- `age`: User's age
- `gender`: User's gender
- `height`: User's height in cm
- `height_unit`: Height unit (default: 'cm')
- `target_weight`: Target weight
- `starting_weight`: Starting weight
- `weight_unit`: Weight unit (default: 'kg')
- `ideal_weight_range`: JSON object with min/max values
- `calorie_goal`: Daily calorie goal
- `joined_date`: Date when user joined
- `subscription`: JSON object with subscription details

### 2. bmi_entries
Stores BMI calculation entries:
- `id`: Unique identifier for the entry
- `user_id`: Reference to the user
- `date`: Date of the entry
- `weight`: Weight value
- `unit`: Unit of weight (kg/lbs)
- `bmi`: Calculated BMI value
- `status`: BMI status (Normal, Overweight, etc.)

## Running Locally with Supabase

1. Start the Supabase local development setup:
   ```bash
   supabase start
   ```

2. Apply the migrations:
   ```bash
   supabase db push
   ```

3. Run the React app:
   ```bash
   npm run dev
   ```

## Authentication

The app supports Google OAuth authentication. To set it up:

1. Go to your Supabase dashboard
2. Navigate to Authentication > Providers
3. Enable Google and add your redirect URLs:
   - For development: `http://localhost:3000/auth/callback`
   - For production: `https://yourdomain.com/auth/callback`

## How It Works

The app follows this logic:

1. Checks for Supabase environment variables
2. If available, tries to get the current user session
3. If logged in, loads user data from Supabase
4. If not logged in or no Supabase config, falls back to localStorage
5. Updates to profiles and entries are synchronized to Supabase when available
6. Falls back to localStorage when Supabase is not available

## Error Handling

- If Supabase is not properly configured, the app will fall back to localStorage
- All operations are designed to work offline-first
- Errors are logged to the console but don't break the app