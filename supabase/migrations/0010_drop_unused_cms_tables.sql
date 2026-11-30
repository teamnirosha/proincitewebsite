-- Drop unused draft CMS tables and enums from 0001_cms_schema.sql.
-- Active tables kept intact: public.admin_users, public.blogs, public.enquiries.
-- Run once in the Supabase SQL Editor.

drop table if exists public.entry_sources cascade;
drop table if exists public.entry_relations cascade;
drop table if exists public.sources cascade;
drop table if exists public.catalogue_entries cascade;
drop table if exists public.domains cascade;
drop table if exists public.ingestion_drafts cascade;

drop type if exists public.entry_kind;
drop type if exists public.content_status;
