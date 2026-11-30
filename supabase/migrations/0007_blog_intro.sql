-- Optional editor-written introduction shown on /blog/<slug> between the title
-- block and the article body. Additive and non-destructive: existing rows keep
-- intro = null (the page then shows no introduction) until an editor adds one
-- in /admin. Run in the Supabase SQL Editor after 0006.
--
-- The site and admin keep working before this migration is applied: reads fall
-- back to the legacy column list, and saving a post without an introduction
-- still succeeds.

alter table blogs add column if not exists intro text;

alter table blogs drop constraint if exists blogs_intro_length;
alter table blogs
  add constraint blogs_intro_length check (intro is null or char_length(intro) <= 700);

-- Existing policies ("public read published blogs", "admin manage blogs") and
-- table grants already cover the new column; no policy change is needed.
