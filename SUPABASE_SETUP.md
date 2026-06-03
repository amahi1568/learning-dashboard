# Supabase Database Setup

## Create `courses` table

Run this SQL in your Supabase project's SQL editor:

```sql
create extension if not exists pgcrypto;

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('React Basics', 60, 'BookOpen'),
  ('TypeScript Mastery', 45, 'Code2'),
  ('Next.js Advanced', 80, 'Rocket'),
  ('Web Performance', 35, 'Zap'),
  ('Database Design', 70, 'Database');
```

## Notes
- The `icon_name` values must match exports from `lucide-react` (e.g., `BookOpen`, `Code2`, `Rocket`).
- After running the SQL, your dashboard will fetch and display these courses automatically.
- If you use Row Level Security (RLS), ensure the anon/public role can `SELECT` from `courses` for the dashboard to read data using the public anon key.

## Environment variables

Add these to your `.env.local` (already present in this repo as `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

Restart your dev server after updating environment variables.
