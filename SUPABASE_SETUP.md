# Supabase Setup Guide (Step-by-Step)

## 1. Create a Supabase Project (Free)
- Go to [https://supabase.com](https://supabase.com)
- Sign up / Log in
- Click **New Project**
- Choose a team → Name: `brain-game` → Create
- Wait ~2 minutes for the database to spin up

## 2. Get Your API Keys
- In your project dashboard, go to: **Project Settings → API**
- Copy these two values:
  - `Project URL` (looks like `https://abcdefgh12345678.supabase.co`)
  - `anon public` API Key (starts with `eyJhbG...`)

## 3. Add the Keys to This Project
1. Open `env-setup.txt` in this folder
2. Replace the placeholder values with your real keys:
   ```
   VITE_SUPABASE_URL=https://your-real-project.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhb...your-real-key
   ```
3. Save the file as `.env.local` (with a dot at the start — it will become hidden)
4. Restart the dev server: stop it (Ctrl+C) and run `npm run dev` again

## 4. Create the Database Table
- In Supabase dashboard, go to **SQL Editor**
- Click **New query**
- Open `supabase-schema.sql` from this project folder
- Copy the entire SQL and paste it into the editor
- Click **Run**
- This creates:
  - `profiles` table
  - Row Level Security (so users can only access their own data)
  - Auto-profile creation on signup

## 5. Enable Authentication Providers
- In Supabase dashboard, go to **Authentication → Providers**
- Make sure **Email** is enabled (should be on by default)
- Optional: enable **Google** for one-click login
  - You will need a Google Cloud project + OAuth credentials (free)

## 6. Test Login
- Open the app in the browser
- Go to `/login`
- Try registering with an email + password
- If it works, the user profile is automatically created in the `profiles` table
- Points, unlocks, and high scores will now persist across sessions

## Troubleshooting
| Problem | Solution |
|---------|----------|
| "Supabase not configured" error | Check that `.env.local` exists with the correct keys, and restart the dev server |
| Registration fails silently | Check browser DevTools Console for error messages |
| Profile not created after signup | Run the SQL schema again in the SQL Editor |
