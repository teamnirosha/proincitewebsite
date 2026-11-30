-- Public storage bucket for blog cover and inline images uploaded from /admin.
-- Run once in the Supabase SQL Editor.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'blog-images',
  'blog-images',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read blog images" on storage.objects;
create policy "Public can read blog images"
  on storage.objects for select
  using (bucket_id = 'blog-images');

drop policy if exists "Admins can upload blog images" on storage.objects;
create policy "Admins can upload blog images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'blog-images'
    and (
      exists (select 1 from public.admin_users where id = auth.uid())
      or (select coalesce(lower(auth.jwt() ->> 'email') = 'admin@proincite.com', false))
    )
  );

drop policy if exists "Admins can update blog images" on storage.objects;
create policy "Admins can update blog images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (
      exists (select 1 from public.admin_users where id = auth.uid())
      or (select coalesce(lower(auth.jwt() ->> 'email') = 'admin@proincite.com', false))
    )
  );

drop policy if exists "Admins can delete blog images" on storage.objects;
create policy "Admins can delete blog images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (
      exists (select 1 from public.admin_users where id = auth.uid())
      or (select coalesce(lower(auth.jwt() ->> 'email') = 'admin@proincite.com', false))
    )
  );
