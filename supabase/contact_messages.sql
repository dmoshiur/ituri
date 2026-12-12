-- ITURI TECH — contact inbox (run once in Supabase → SQL Editor)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default 'General',
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
-- Locked down: the website's API uses the service-role key (bypasses RLS).
-- Anonymous visitors can never read messages directly from the database.
alter table public.contact_messages enable row level security;
