-- Прогресс пользователей. Каждый видит и меняет только свою строку.
create table public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  scores jsonb not null default '{}'::jsonb
);
alter table public.progress enable row level security;
grant select, insert, update on public.progress to authenticated;
create policy "own progress" on public.progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Мои карточки
alter table public.progress add column if not exists cards jsonb not null default '{}'::jsonb;

-- Время на сайте
alter table public.progress add column if not exists time jsonb not null default '{}'::jsonb;
