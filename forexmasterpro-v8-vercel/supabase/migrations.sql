-- ForexMasterProFX V8 — Supabase migration
-- Run in Supabase SQL Editor (project: rhzxpodcggmlozpdlkne).
-- This is additive / backward-compatible with the V7 tables.
-- NEVER paste a secret / service_role key anywhere in this repo.

create table if not exists public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  pair text not null default 'EUR/USD',
  direction text not null default 'Long',
  date date not null,
  entry numeric, stop numeric, take_profit numeric,
  result_r numeric,
  plan_followed boolean,
  emotion text,
  notes text,
  screenshot_path text,
  created_at timestamptz not null default now()
);
alter table public.trades enable row level security;
drop policy if exists "own trades" on public.trades;
create policy "own trades" on public.trades
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  status text not null default 'none', -- none | active | cancelled | expired
  tier text, -- founding | second | third | established
  price_gbp numeric,
  stripe_customer_id text,
  stripe_subscription_id text,
  discord_access text not null default 'revoked', -- active | revoked
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.memberships enable row level security;
drop policy if exists "own membership" on public.memberships;
create policy "own membership" on public.memberships
  for select using (auth.uid() = user_id);
-- No client write policies on memberships: only the Stripe webhook
-- (server-side, with the secret key) may insert/update them.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  pair text not null default 'EUR/USD',
  direction text,
  sydney_high numeric, sydney_low numeric,
  entry numeric, stop numeric, take_profit numeric,
  result_r numeric,
  plan_followed boolean,
  reasoning text, lessons text,
  screenshot_path text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
drop policy if exists "published reviews readable" on public.reviews;
create policy "published reviews readable" on public.reviews
  for select using (published = true);

-- Private storage bucket for chart screenshots (create in Storage if absent):
-- bucket: chart-screenshots, private. Policies: owner can upload/read own
-- files under their uid folder; signed URLs are used for viewing.
