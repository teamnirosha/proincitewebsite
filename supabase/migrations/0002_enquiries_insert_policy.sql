-- Allow validated public contact-form submissions to insert into `enquiries`.
-- Reads/updates remain restricted to service-role / authenticated editors.
create policy "public insert enquiries"
  on enquiries
  for insert
  to anon, authenticated
  with check (consent = true);
