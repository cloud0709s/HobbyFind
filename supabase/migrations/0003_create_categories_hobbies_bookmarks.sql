-- HobbyFind catalog and bookmarks.
-- Safe to run more than once. Hobby ids match the cards on screen.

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
  create table if not exists public.categories (
    id integer primary key,
    slug text not null unique,
    name text not null,
    description text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  create table if not exists public.hobbies (
    id integer primary key,
    category_id integer not null references public.categories (id),
    name text not null,
    description text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  create table if not exists public.bookmarks (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.users (id) on delete cascade,
    hobby_id integer not null references public.hobbies (id),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (user_id, hobby_id)
  );

  alter table public.categories
    add column if not exists updated_at timestamptz not null default now();
  alter table public.hobbies
    add column if not exists updated_at timestamptz not null default now();
  alter table public.bookmarks
    add column if not exists updated_at timestamptz not null default now();

  create index if not exists hobbies_category_id_idx
    on public.hobbies (category_id);
  create index if not exists bookmarks_user_id_created_at_idx
    on public.bookmarks (user_id, created_at desc);

  alter table public.categories enable row level security;
  alter table public.hobbies enable row level security;
  alter table public.bookmarks enable row level security;

  if not exists (
    select 1 from pg_constraint where conname = 'bookmarks_hobby_id_fkey'
  ) then
    alter table public.bookmarks
      add constraint bookmarks_hobby_id_fkey
      foreign key (hobby_id) references public.hobbies (id);
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_categories_updated_at'
  ) then
    create trigger set_categories_updated_at
      before update on public.categories
      for each row
      execute function public.set_updated_at();
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_hobbies_updated_at'
  ) then
    create trigger set_hobbies_updated_at
      before update on public.hobbies
      for each row
      execute function public.set_updated_at();
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_bookmarks_updated_at'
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

insert into public.categories (id, slug, name, description)
values
  (1, 'sports', '운동형', '몸을 움직이며 활력을 얻는 취미'),
  (2, 'intelligence', '지능형', '생각하고 배우며 성장하는 취미'),
  (3, 'art', '예술형', '손으로 만들고 표현하는 취미')
on conflict (id) do update
set
  slug = excluded.slug,
  name = excluded.name,
  description = excluded.description,
  updated_at = now();

insert into public.hobbies (id, category_id, name, description)
values
  (1, 1, '조깅/러닝', '리듬에 맞춰 달리며 몸을 깨우는 취미예요.'),
  (2, 1, '요가', '호흡과 함께 몸을 부드럽게 풀어 주는 취미예요.'),
  (3, 1, '수영', '물속에서 전신을 고르게 움직이는 취미예요.'),
  (4, 1, '자전거', '바람을 가르며 길을 달리는 취미예요.'),
  (5, 1, '클라이밍', '손과 발로 벽을 오르며 집중하는 취미예요.'),
  (6, 1, '댄스', '음악에 몸을 맡기고 표현하는 취미예요.'),
  (7, 2, '독서', '한 권의 책으로 생각을 넓히는 취미예요.'),
  (8, 2, '퍼즐', '조각을 맞춰 가며 집중력을 키우는 취미예요.'),
  (9, 2, '체스', '수를 읽으며 전략을 겨루는 취미예요.'),
  (10, 2, '프로그래밍', '문제를 코드로 풀어 가는 취미예요.'),
  (11, 2, '외국어 학습', '새로운 말로 세상을 넓히는 취미예요.'),
  (12, 2, '사진 촬영', '순간을 프레임에 담아 보는 취미예요.'),
  (13, 3, '그림 그리기', '색과 선으로 마음을 표현하는 취미예요.'),
  (14, 3, '악기 연주', '소리로 감정을 전하는 취미예요.'),
  (15, 3, '요리', '재료를 다듬어 한 상을 만드는 취미예요.'),
  (16, 3, '서예', '붓끝으로 글자에 마음을 담는 취미예요.'),
  (17, 3, '도자기 만들기', '흙을 빚어 쓸모 있는 형태를 만드는 취미예요.'),
  (18, 3, '정원 가꾸기', '식물을 돌보며 계절을 느끼는 취미예요.')
on conflict (id) do update
set
  category_id = excluded.category_id,
  name = excluded.name,
  description = excluded.description,
  updated_at = now();

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.categories to service_role;
grant select, insert, update, delete on table public.hobbies to service_role;
grant select, insert, update, delete on table public.bookmarks to service_role;

drop policy if exists categories_service_role_all on public.categories;
create policy categories_service_role_all
  on public.categories
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists hobbies_service_role_all on public.hobbies;
create policy hobbies_service_role_all
  on public.hobbies
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists bookmarks_service_role_all on public.bookmarks;
create policy bookmarks_service_role_all
  on public.bookmarks
  for all
  to service_role
  using (true)
  with check (true);
