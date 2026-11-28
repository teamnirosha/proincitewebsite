-- DRAFT — NOT APPLIED. Proposed schema for the Proincite custom CMS.
-- Review before running against any Supabase project. Mirrors src/content/types.ts.

create type entry_kind as enum (
  'certifiable-standard','guidance','regulation','framework','attestation',
  'appraisal','program','credential','service'
);
create type content_status as enum ('draft','in_review','starter','reviewed','archived');

create table domains (
  slug text primary key,
  name text not null,
  short text not null,
  description text not null,
  sort_order int not null default 0
);

create table catalogue_entries (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  subject text not null,
  kind entry_kind not null,
  domain text not null references domains(slug),
  publisher text,
  jurisdiction text not null,
  summary text not null,
  note text,
  pillars text[] not null default '{}',
  featured boolean not null default false,
  status content_status not null default 'draft',
  body_md text,                       -- long-form guidance (original wording only)
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

create table entry_relations (
  entry_id uuid references catalogue_entries(id) on delete cascade,
  related_id uuid references catalogue_entries(id) on delete cascade,
  primary key (entry_id, related_id),
  check (entry_id <> related_id)
);

create table sources (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null check (url ~ '^https://'),
  reviewed_on date not null,
  reviewed_by uuid references auth.users(id)
);

create table entry_sources (
  entry_id uuid references catalogue_entries(id) on delete cascade,
  source_id uuid references sources(id) on delete restrict,
  primary key (entry_id, source_id)
);

-- Inbound drafts from automation (e.g. n8n). Never auto-published.
create table ingestion_drafts (
  id uuid primary key default gen_random_uuid(),
  source_system text not null default 'n8n',
  payload jsonb not null,
  target_slug text,
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  received_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz
);

-- Enquiries (when the contact form is connected). Minimal fields; define retention.
create table enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text not null,
  role text,
  country text not null,
  interests text[] not null,
  timeline text,
  message text not null,
  consent boolean not null check (consent),
  created_at timestamptz not null default now()
);

-- Row-level security: public reads only published content; writes via editors.
alter table domains enable row level security;
alter table catalogue_entries enable row level security;
alter table entry_relations enable row level security;
alter table sources enable row level security;
alter table entry_sources enable row level security;
alter table ingestion_drafts enable row level security;
alter table enquiries enable row level security;

create policy "public read domains" on domains for select using (true);
create policy "public read published entries" on catalogue_entries
  for select using (status in ('starter','reviewed'));
create policy "public read relations" on entry_relations for select using (true);
create policy "public read sources" on sources for select using (true);
create policy "public read entry sources" on entry_sources for select using (true);
-- ingestion_drafts and enquiries: no public policies (service role / editor role only).
-- TODO: editor role policies based on a profiles table or JWT claim.
