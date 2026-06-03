# Supabase Database Setup Guide

## Create "courses" Table

Run this SQL in your Supabase SQL Editor:

```sql
CREATE TABLE courses (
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

## Environment Variables

Add these to your `.env.local`:
- NEXT_PUBLIC_SUPABASE_URL: Your Supabase project URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase anonymous key

Both are available in Supabase Project Settings > API
