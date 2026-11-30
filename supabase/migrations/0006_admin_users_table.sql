-- Visible admin registry in `public` schema, linked to `auth.users`.
-- Passwords remain securely hashed in `auth.users` (Supabase Auth).

create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "admin read own profile"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = id);

grant select on table public.admin_users to authenticated;

insert into public.admin_users (id, email, role)
select id, email, 'admin'
from auth.users
where email = 'admin@proincite.com'
on conflict (email) do nothing;
