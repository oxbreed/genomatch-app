-- West Africa testing centres. Matches the live table shape:
-- country is an ISO2 code for Nigeria and neighbouring countries, plus
-- optional tier and notes. Rows are seeded on the live database separately.
-- Not applied to the live database by this change.
-- A fresh database should run this instead of the removed NG/GB seed in
-- 20261205120000_genotype_preferences.sql.

create table if not exists public.testing_centres (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  country text not null check (country in ('NG', 'GH', 'SN', 'CI', 'CM', 'BJ', 'TG', 'BF', 'NE', 'SL', 'GM')),
  address text,
  phone text,
  website text,
  source_url text not null,
  last_verified_at date not null,
  status text not null default 'active' check (status in ('active', 'hidden')),
  tier text,
  notes text,
  created_at timestamptz not null default now(),
  unique (name, city)
);

comment on table public.testing_centres is
  'Curated West Africa testing centres. Hidden and stale rows are not readable by members.';

alter table public.testing_centres enable row level security;

drop policy if exists testing_centres_read_fresh on public.testing_centres;
create policy testing_centres_read_fresh
  on public.testing_centres
  for select
  to authenticated
  using (
    status = 'active'
    and last_verified_at >= (current_date - interval '12 months')
  );

revoke all on public.testing_centres from anon, authenticated, public;
grant select on public.testing_centres to authenticated;
