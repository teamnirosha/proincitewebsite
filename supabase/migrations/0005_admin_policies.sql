-- Admin-only access for enquiries and blogs, plus enquiry deletion.
-- Run in the Supabase SQL Editor after 0003 (and 0004 if seeding blogs).
-- Safe to re-run.
--
-- Why: the 0003 policies allow ANY authenticated Supabase user. If sign-ups are
-- enabled on the project, a self-registered account could read enquiries or
-- edit blogs. These policies limit admin access to the addresses listed in
-- public.is_admin(), matching ADMIN_EMAILS in src/lib/admin-auth.ts.
-- To add an admin later, edit the array below and re-run this file.

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(
    lower(auth.jwt() ->> 'email') = any (array['admin@proincite.com']),
    false
  );
$$;

-- Enquiries: admin read / update / delete (public insert policy from 0002 is unchanged).
drop policy if exists "admin read enquiries" on enquiries;
create policy "admin read enquiries"
  on enquiries for select to authenticated
  using (public.is_admin());

drop policy if exists "admin update enquiries" on enquiries;
create policy "admin update enquiries"
  on enquiries for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admin delete enquiries" on enquiries;
create policy "admin delete enquiries"
  on enquiries for delete to authenticated
  using (public.is_admin());

-- Blogs: admin manages everything; the public read policy for published posts is unchanged.
drop policy if exists "admin manage blogs" on blogs;
create policy "admin manage blogs"
  on blogs for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
