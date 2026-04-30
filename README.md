# Betworth MVP

Betworth is a personal intelligence system: save memories manually, run 2-hour browsing sessions (user-controlled), and generate AI insights.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS (dark, premium UI)
- Supabase (auth + Postgres)
- OpenAI API (summaries/insights)
- Chrome Extension (Manifest V3)

## Setup
1. `npm install`
2. Create `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
3. `npm run dev`
4. Open `http://localhost:3000`

## Supabase Schema
```sql
create table memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  url text not null,
  title text,
  note text,
  category text,
  tags text[] default '{}',
  summary text,
  key_points text[] default '{}',
  session_id uuid,
  source text check (source in ('manual','session')) not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table memory_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  status text check (status in ('active','completed','stopped')) not null,
  started_at timestamptz not null,
  ended_at timestamptz,
  duration_minutes int,
  summary text,
  created_at timestamptz default now()
);
```

## Chrome Extension
- Load unpacked from `/extension` in Chrome Extensions.
- Tracks pages only when `sessionActive=true` in extension storage.
- Ignores incognito and sensitive URLs.

## MVP Pages
- Dashboard
- Save Memory
- Sessions
- Search
- Memory Detail
- Settings
