# Supabase Integration Setup Guide

This is a manual setup guide for getting Supabase CLI running on Windows.

## Steps for manual CLI setup:

1. Create a new project directly from supabase.com website:
   - Go to supabase.com
   - Create a new account and create a new project
   - Fill the project ID where you read clearly

## Manual Project Setup:

1. Create a new project on Supabase dashboard
2. Get your project URL and anon key from Settings > API
3. Update your .env.local file with these values:
   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

## Database Schema Setup:

Run the SQL from supabase/migrations/001_initial_schema.sql in your Supabase SQL editor:

1. Go to your Supabase project dashboard
2. Navigate to SQL editor
3. Copy and paste the contents of supabase/migrations/001_initial_schema.sql
4. Run the SQL to create your tables

## Testing the Setup:

Once you have your Supabase credentials:
1. Update your .env.local file
2. Run `npm run dev` to start the development server
3. The app will automatically detect and use Supabase when configured