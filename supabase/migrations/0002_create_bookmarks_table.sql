-- Member bookmarks. One row per user and hobby. Safe to run more than once.

do $$
begin
  create table if not exists public.bookmarks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.users (id) on delete cascade,
    hobby_id integer not null check (hobby_id between 1 and 18),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (user_id, hobby_id)
  );

  create index if not exists bookmarks_user_id_created_at_idx
    on public.bookmarks (user_id, created_at desc);

  alter table public.bookmarks enable row level security;

  grant select, insert, update, delete on table public.users to service_role;
  grant select, insert, update, delete on table public.bookmarks to service_role;

  if not exists (
    select 1
    from pg_trigger
    where tgname = 'set_bookmarks_updated_at'
  ) then
    create trigger set_bookmarks_updated_at
      before update on public.bookmarks
      for each row
      execute function public.set_updated_at();
  end if;
exception
  when duplicate_object then
    null;
end $$;
