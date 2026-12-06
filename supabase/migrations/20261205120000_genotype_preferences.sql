-- GenoMatch 1.1: member-chosen genotype preferences, mutual discovery filter,
-- hub count, and a curated testing-centre directory.
-- Null preferred_genotypes means the member set no limit (every genotype).
-- This file is not applied to a live project from the app build.

alter table public.profiles
  add column if not exists preferred_genotypes public.genotype_type[];

comment on column public.profiles.preferred_genotypes is
  'Genotypes this member chose to meet. Null means no limit. A personal preference, not a clinical recommendation.';

create index if not exists profiles_preferred_genotypes_idx
  on public.profiles using gin (preferred_genotypes);

create or replace function public.genotype_preference_allows(
  candidate public.genotype_type,
  preference public.genotype_type[]
) returns boolean
language sql
immutable
as $$
  select preference is null
    or (candidate is not null and candidate = any(preference));
$$;

create or replace function public.gender_matches_interest(
  gender text,
  interested_in text[]
) returns boolean
language sql
immutable
as $$
  select
    interested_in is null
    or cardinality(interested_in) = 0
    or 'everyone' = any(interested_in)
    or (
      case lower(btrim(coalesce(gender, '')))
        when 'female' then 'women'
        when 'woman' then 'women'
        when 'women' then 'women'
        when 'she/her' then 'women'
        when 'she/they' then 'women'
        when 'male' then 'men'
        when 'man' then 'men'
        when 'men' then 'men'
        when 'he/him' then 'men'
        when 'he/they' then 'men'
        when '' then null
        else 'beyond_binary'
      end
    ) = any(interested_in);
$$;

-- Store builds call discovery_profiles_for_viewer(integer) with { max_rows }.
-- Do not drop that signature. The four-argument function has no defaults so
-- PostgREST can still tell the two overloads apart.

create or replace function public.discovery_profiles_for_viewer(
  max_rows integer,
  p_genotypes public.genotype_type[],
  p_verified_only boolean,
  p_offset integer
)
returns table (
  id uuid,
  display_name text,
  date_of_birth date,
  city text,
  country text,
  gender text,
  genotype public.genotype_type,
  genotype_verified boolean,
  photos text[],
  bio text,
  interests text[],
  relationship_goal text,
  verification_status text,
  height_cm smallint,
  religion text,
  drinking_status text,
  smoking_status text,
  education_status text,
  last_active_at timestamptz,
  created_at timestamptz,
  distance_band text
)
language sql
security definer
set search_path = public
stable
as $$
  select
    p.id,
    p.display_name,
    p.date_of_birth,
    p.city,
    p.country,
    p.gender,
    p.genotype,
    p.genotype_verified,
    p.photos,
    p.bio,
    p.interests,
    p.relationship_goal,
    p.verification_status,
    p.height_cm,
    p.religion,
    p.drinking_status,
    p.smoking_status,
    p.education_status,
    p.last_active_at,
    p.created_at,
    public.coarse_distance_band(
      viewer.approx_lat,
      viewer.approx_lng,
      p.approx_lat,
      p.approx_lng,
      public.normalize_city_key(viewer.city),
      public.normalize_city_key(p.city)
    ) as distance_band
  from public.profiles viewer
  join public.profiles p on p.id <> viewer.id
  where viewer.id = auth.uid()
    and viewer.account_status = 'active'
    and p.account_status = 'active'
    and p.onboarding_completed = true
    and p.display_name is not null
    and btrim(p.display_name) <> ''
    and public.genotype_preference_allows(
      p.genotype,
      coalesce(p_genotypes, viewer.preferred_genotypes)
    )
    and public.genotype_preference_allows(
      viewer.genotype,
      p.preferred_genotypes
    )
    and public.gender_matches_interest(p.gender, viewer.interested_in)
    and (not coalesce(p_verified_only, false) or p.genotype_verified = true)
    and not exists (
      select 1 from public.blocks b
      where (b.blocker_id = viewer.id and b.blocked_id = p.id)
         or (b.blocker_id = p.id and b.blocked_id = viewer.id)
    )
    and not exists (
      select 1 from public.likes l
      where l.liker_id = viewer.id and l.liked_id = p.id
    )
    and not exists (
      select 1 from public.passes ps
      where ps.passer_id = viewer.id and ps.passed_id = p.id
    )
  order by p.created_at desc
  limit greatest(1, least(coalesce(max_rows, 50), 100))
  offset greatest(coalesce(p_offset, 0), 0);
$$;

revoke all on function public.discovery_profiles_for_viewer(integer, public.genotype_type[], boolean, integer) from public, anon;
grant execute on function public.discovery_profiles_for_viewer(integer, public.genotype_type[], boolean, integer) to authenticated;

-- Same return shape as the store-build function. No genotype argument, so the
-- new filter is not applied from this entry point (p_genotypes is null).
create or replace function public.discovery_profiles_for_viewer(max_rows integer default 50)
returns table (
  id uuid,
  display_name text,
  date_of_birth date,
  city text,
  country text,
  gender text,
  genotype public.genotype_type,
  genotype_verified boolean,
  photos text[],
  bio text,
  interests text[],
  relationship_goal text,
  verification_status text,
  height_cm smallint,
  religion text,
  drinking_status text,
  smoking_status text,
  education_status text,
  last_active_at timestamptz,
  created_at timestamptz,
  distance_band text
)
language sql
security definer
set search_path = public
stable
as $$
  select * from public.discovery_profiles_for_viewer(
    coalesce(max_rows, 50),
    null::public.genotype_type[],
    false,
    0
  );
$$;

revoke all on function public.discovery_profiles_for_viewer(integer) from public;
grant execute on function public.discovery_profiles_for_viewer(integer) to authenticated;

create or replace function public.genotype_hub_stats()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  match_count integer := 0;
begin
  if auth.uid() is null then
    return jsonb_build_object('match_count', 0);
  end if;

  select count(*)::integer
    into match_count
  from public.discovery_profiles_for_viewer(100, null, false, 0);

  return jsonb_build_object('match_count', match_count);
end;
$$;

revoke all on function public.genotype_hub_stats() from public, anon;
grant execute on function public.genotype_hub_stats() to authenticated;

-- Lock-screen pushes stay generic. No message preview and no genotype.
create or replace function public.notify_message_push()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recipient_id uuid;
  recipient_token text;
begin
  select case
    when m.user_a_id = new.sender_id then m.user_b_id
    else m.user_a_id
  end
  into recipient_id
  from public.matches m
  where m.id = new.match_id;

  if recipient_id is null then
    return new;
  end if;

  select p.expo_push_token
  into recipient_token
  from public.profiles p
  where p.id = recipient_id
    and (
      p.last_active_at is null
      or p.last_active_at < now() - interval '45 seconds'
    );

  if recipient_token is null then
    return new;
  end if;

  perform public.send_expo_push(
    recipient_token,
    'New message',
    'New message',
    jsonb_build_object('type', 'message', 'matchId', new.match_id)
  );

  return new;
end;
$$;

create or replace function public.notify_match_push()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recipient_token text;
begin
  select p.expo_push_token
  into recipient_token
  from public.profiles p
  where p.id = new.user_a_id
    and (
      p.last_active_at is null
      or p.last_active_at < now() - interval '45 seconds'
    );

  if recipient_token is not null then
    perform public.send_expo_push(
      recipient_token,
      'New match',
      'New match',
      jsonb_build_object('type', 'match', 'matchId', new.id)
    );
  end if;

  select p.expo_push_token
  into recipient_token
  from public.profiles p
  where p.id = new.user_b_id
    and (
      p.last_active_at is null
      or p.last_active_at < now() - interval '45 seconds'
    );

  if recipient_token is not null then
    perform public.send_expo_push(
      recipient_token,
      'New match',
      'New match',
      jsonb_build_object('type', 'match', 'matchId', new.id)
    );
  end if;

  return new;
end;
$$;

create table if not exists public.testing_centres (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  country text not null check (country in ('NG', 'GB')),
  address text,
  phone text,
  website text,
  source_url text not null,
  last_verified_at date not null,
  status text not null default 'active' check (status in ('active', 'hidden')),
  created_at timestamptz not null default now()
);

comment on table public.testing_centres is
  'Curated testing centres. Rows are copied from official pages that were opened by a person. Stale rows are hidden.';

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

insert into public.testing_centres
  (name, city, country, address, phone, website, source_url, last_verified_at, status)
select *
from (
  values
    (
      'NCL Red Cell Community Service',
      'London',
      'GB',
      'Sickle Cell and Thalassaemia Centre, 17a Hornsey Street, Holloway, London N7 8GG',
      '020 3316 8853',
      'https://www.whittington.nhs.uk/default.asp?c=10885',
      'https://www.whittington.nhs.uk/default.asp?c=10885',
      date '2026-12-05',
      'active'
    ),
    (
      'Manchester Sickle Cell and Thalassaemia Centre',
      'Manchester',
      'GB',
      '352 Oxford Road, Manchester M13 9NL',
      '0161 529 6605',
      'https://www.manchesterlco.org/services/citywide-adult-community-services/msctc/',
      'https://www.manchesterlco.org/services/citywide-adult-community-services/msctc/',
      date '2026-12-05',
      'active'
    ),
    (
      'Sickle Cell and Thalassaemia Centre, Sandwell and West Birmingham NHS Trust',
      'Birmingham',
      'GB',
      'Midland Metropolitan University Hospital, Birmingham',
      '0121 507 6040',
      'https://www.swbh.nhs.uk/services/sickle-cell-and-thalassaemia/',
      'https://www.swbh.nhs.uk/services/sickle-cell-and-thalassaemia/',
      date '2026-12-05',
      'active'
    ),
    (
      'East London Sickle Cell and Thalassaemia Service',
      'London',
      'GB',
      '19-21 High Street South, East Ham, London E6 6EN',
      '020 8821 0800',
      'https://www.elft.nhs.uk/scyps/our-services/sickle-cell-and-thalassaemia',
      'https://www.elft.nhs.uk/scyps/our-services/sickle-cell-and-thalassaemia',
      date '2026-12-05',
      'active'
    ),
    (
      'NELFT community haemoglobinopathy service',
      'Ilford',
      'GB',
      null,
      null,
      'https://www.nelft.nhs.uk/services-waltham-forest-community-haemoglobinopathy',
      'https://www.nelft.nhs.uk/services-waltham-forest-community-haemoglobinopathy',
      date '2026-12-05',
      'active'
    ),
    (
      'Barts Health sickle cell and thalassaemia service',
      'London',
      'GB',
      null,
      null,
      'https://www.bartshealth.nhs.uk/sickle-cell',
      'https://www.bartshealth.nhs.uk/sickle-cell',
      date '2026-12-05',
      'active'
    ),
    (
      'Imperial College Healthcare haematology',
      'London',
      'GB',
      'Catherine Lewis Centre, Hammersmith Hospital, Du Cane Road, London W12 0HS',
      '020 3313 3297',
      'https://www.imperial.nhs.uk/our-services/haematology',
      'https://www.imperial.nhs.uk/our-services/haematology',
      date '2026-12-05',
      'active'
    ),
    (
      'King''s College Hospital red cell haematology',
      'London',
      'GB',
      'Denmark Hill, London SE5 9RS',
      null,
      'https://www.kch.nhs.uk/services/services-a-to-z/red-cell-haematology/',
      'https://www.kch.nhs.uk/services/services-a-to-z/red-cell-haematology/',
      date '2026-12-05',
      'active'
    ),
    (
      'St George''s sickle cell and thalassaemia service',
      'London',
      'GB',
      null,
      null,
      'https://www.stgeorges.nhs.uk/service/diagnostic-services/haematology/sickle-cell-and-thalassaemia/',
      'https://www.stgeorges.nhs.uk/service/diagnostic-services/haematology/sickle-cell-and-thalassaemia/',
      date '2026-12-05',
      'active'
    ),
    (
      'Chelsea and Westminster haematology',
      'London',
      'GB',
      null,
      null,
      'https://www.chelwest.nhs.uk/services/medicine/haematology',
      'https://www.chelwest.nhs.uk/services/medicine/haematology',
      date '2026-12-05',
      'active'
    ),
    (
      'Lagos University Teaching Hospital, Haematology and Blood Transfusion',
      'Lagos',
      'NG',
      'Idi-Araba, Surulere, Lagos',
      null,
      'https://luth.gov.ng/departments/haematology/',
      'https://luth.gov.ng/departments/haematology/',
      date '2026-12-05',
      'active'
    ),
    (
      'Lagos State University Teaching Hospital, Haematology',
      'Lagos',
      'NG',
      '1-5 Oba Akinjobi Way, Ikeja, Lagos',
      '+234-913-132-1160',
      'https://lasuth.org.ng/department/clinical_department?clinical=Haematology',
      'https://lasuth.org.ng/department/clinical_department?clinical=Haematology',
      date '2026-12-05',
      'active'
    ),
    (
      'University College Hospital Ibadan, Haematology',
      'Ibadan',
      'NG',
      'Queen Elizabeth Road, Ibadan, Oyo State',
      '08131733447',
      'https://uch-ibadan.org.ng/haematology/',
      'https://uch-ibadan.org.ng/haematology/',
      date '2026-12-05',
      'active'
    ),
    (
      'National Sickle Cell Centre, Sickle Cell Foundation Nigeria',
      'Lagos',
      'NG',
      'Opp. Lagos University Teaching Hospital, Ishaga Road, Idi-Araba, Surulere, Lagos',
      '+234-810 000 2001',
      'https://www.sicklecellfoundation.com/',
      'https://www.sicklecellfoundation.com/',
      date '2026-12-05',
      'active'
    )
) as seed(name, city, country, address, phone, website, source_url, last_verified_at, status)
where not exists (
  select 1 from public.testing_centres existing
  where existing.source_url = seed.source_url
);

notify pgrst, 'reload schema';
