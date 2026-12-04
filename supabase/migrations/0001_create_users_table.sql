-- HobbyFind username/password accounts.
-- Password is stored only as a bcrypt hash. Safe to run more than once.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
begin
  create table if not exists public.users (
    id uuid primary key default gen_random_uuid(),
    username text not null unique,
    password_hash text not null,
    agreed_terms_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  alter table public.users
    add column if not exists updated_at timestamptz not null default now();

  alter table public.users enable row level security;

  if not exists (
    select 1
    from pg_trigger
    where tgname = 'set_users_updated_at'
  ) then
    create trigger set_users_updated_at
      before update on public.users
      for each row
      execute function public.set_updated_at();
  end if;
exception
  when duplicate_object then
    null;
end $$;

-- The Data API role needs an explicit table grant. RLS stays on so
-- anon and authenticated cannot read password hashes. service_role
-- is the only role the Next.js server uses for signup and login.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.users to service_role;

drop policy if exists users_service_role_all on public.users;
create policy users_service_role_all
  on public.users
  for all
  to service_role
  using (true)
  with check (true);
