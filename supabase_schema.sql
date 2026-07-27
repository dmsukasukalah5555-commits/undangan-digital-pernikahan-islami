-- =====================================================================
-- SUPABASE DATABASE SCHEMA FOR WEDDING INVITATION SAAS PLATFORM
-- Run this in your Supabase SQL Editor
-- =====================================================================

-- 1. Profiles Table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  name text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Invitations Table
create table if not exists public.invitations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null default 'Undangan Pernikahan',
  slug text,
  status text not null default 'active', -- 'active', 'archived', 'trash'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Invitation Data Table (Storing json_data for editor)
create table if not exists public.invitation_data (
  id uuid default gen_random_uuid() primary key,
  invitation_id uuid references public.invitations on delete cascade not null unique,
  json_data jsonb not null default '{}'::jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.invitations enable row level security;
alter table public.invitation_data enable row level security;

-- Profiles Policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Invitations Policies (Every invitation belongs to auth.uid())
create policy "Users can view own invitations"
  on public.invitations for select
  using (auth.uid() = user_id);

create policy "Users can insert own invitations"
  on public.invitations for insert
  with check (auth.uid() = user_id);

create policy "Users can update own invitations"
  on public.invitations for update
  using (auth.uid() = user_id);

create policy "Users can delete own invitations"
  on public.invitations for delete
  using (auth.uid() = user_id);

-- Invitation Data Policies (Scoped via invitation ownership)
create policy "Users can view own invitation data"
  on public.invitation_data for select
  using (
    exists (
      select 1 from public.invitations
      where invitations.id = invitation_data.invitation_id
      and invitations.user_id = auth.uid()
    )
  );

create policy "Users can insert own invitation data"
  on public.invitation_data for insert
  with check (
    exists (
      select 1 from public.invitations
      where invitations.id = invitation_data.invitation_id
      and invitations.user_id = auth.uid()
    )
  );

create policy "Users can update own invitation data"
  on public.invitation_data for update
  using (
    exists (
      select 1 from public.invitations
      where invitations.id = invitation_data.invitation_id
      and invitations.user_id = auth.uid()
    )
  );

create policy "Users can delete own invitation data"
  on public.invitation_data for delete
  using (
    exists (
      select 1 from public.invitations
      where invitations.id = invitation_data.invitation_id
      and invitations.user_id = auth.uid()
    )
  );
