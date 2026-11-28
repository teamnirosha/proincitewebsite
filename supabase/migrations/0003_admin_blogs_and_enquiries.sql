-- Admin blog publishing + enquiry management schema and RLS policies.
-- Run this in Supabase SQL Editor after 0001_cms_schema.sql and 0002_enquiries_insert_policy.sql.

alter table enquiries
  add column if not exists status text not null default 'new'
  check (status in ('new', 'reviewed', 'archived'));

create policy "admin read enquiries"
  on enquiries
  for select
  to authenticated
  using (auth.uid() is not null);

create policy "admin update enquiries"
  on enquiries
  for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create table if not exists blogs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  dek text not null,
  category text not null default 'Field guide',
  body_md text not null,
  reading_minutes int not null default 4 check (reading_minutes > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  author_id uuid references auth.users(id)
);

alter table blogs enable row level security;

create policy "public read published blogs"
  on blogs
  for select
  to anon, authenticated
  using (status = 'published');

create policy "admin manage blogs"
  on blogs
  for all
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

-- Required PostgreSQL table privileges for Supabase anon & authenticated roles
grant usage on schema public to anon, authenticated;
grant insert on table enquiries to anon, authenticated;
grant select, update, delete on table enquiries to authenticated;
grant select on table blogs to anon, authenticated;
grant insert, update, delete on table blogs to authenticated;
