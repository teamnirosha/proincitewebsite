-- Migration: 0011_latest_updates_table.sql
-- Table for fast-moving regulatory & standard advisories, ready for n8n email integration.

create table if not exists public.latest_updates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  issuer text not null,
  category text not null,
  category_label text not null,
  published_date date not null default current_date,
  effective_deadline text,
  affected_entities jsonb not null default '[]'::jsonb,
  summary text not null,
  key_changes jsonb not null default '[]'::jsonb,
  action_required jsonb not null default '[]'::jsonb,
  official_source_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for speedy public reads and category filtering
create index if not exists idx_latest_updates_published_date on public.latest_updates (published, published_date desc);
create index if not exists idx_latest_updates_category on public.latest_updates (category);

-- Enable RLS
alter table public.latest_updates enable row level security;

-- Public can read published updates
create policy "Public can view published updates"
  on public.latest_updates
  for select
  using (published = true);

-- Authenticated admins can manage updates
create policy "Admins can manage all updates"
  on public.latest_updates
  for all
  to authenticated
  using (true)
  with check (true);
