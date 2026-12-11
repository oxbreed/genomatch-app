-- Hide Apple-review demo profiles from regular members.
-- Not applied to the live database by this change.
-- The app also filters these rows before this migration is applied.

alter table public.profiles
  add column if not exists is_demo boolean not null default false;

comment on column public.profiles.is_demo is
  'Apple review seed profile. Visible only to genomatchreview@gmail.com.';

update public.profiles p
set is_demo = true
where coalesce(p.is_demo, false) = false
  and (
    p.display_name like 'Demo – %'
    or p.display_name like 'Demo - %'
    or p.display_name like 'Demo — %'
    or p.avatar_url ilike '%api.dicebear.com%'
    or exists (
      select 1
      from unnest(coalesce(p.photos, '{}'::text[])) as photo
      where photo ilike '%api.dicebear.com%'
    )
    or exists (
      select 1
      from auth.users u
      where u.id = p.id
        and lower(u.email) like '%@demo.genomatch.app'
    )
  );

create or replace function public.viewer_can_see_demo_profiles()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select lower(coalesce(auth.email(), '')) = 'genomatchreview@gmail.com';
$$;

revoke all on function public.viewer_can_see_demo_profiles() from public, anon;
grant execute on function public.viewer_can_see_demo_profiles() to authenticated;

-- Matches, chats, and profile reads go through this view.
drop view if exists public.public_profiles;
create view public.public_profiles
with (security_invoker = off) as
select
  id,
  display_name,
  date_of_birth,
  gender,
  city,
  country,
  bio,
  interests,
  relationship_goal,
  genotype,
  genotype_verified,
  avatar_url,
  photos,
  verification_status,
  height_cm,
  religion,
  drinking_status,
  smoking_status,
  education_status,
  last_active_at,
  created_at
from public.profiles p
where coalesce(p.is_demo, false) = false
   or p.id = auth.uid()
   or public.viewer_can_see_demo_profiles();

comment on view public.public_profiles is
  'Safe projection of other members. Demo seed rows are visible only to the Apple review account.';

revoke all on public.public_profiles from anon, authenticated, public;
grant select on public.public_profiles to authenticated;

-- Store-build discovery (one argument). Live currently has this signature.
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
    and (
      coalesce(p.is_demo, false) = false
      or public.viewer_can_see_demo_profiles()
    )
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
  limit greatest(1, least(coalesce(max_rows, 50), 100));
$$;

revoke all on function public.discovery_profiles_for_viewer(integer) from public, anon;
grant execute on function public.discovery_profiles_for_viewer(integer) to authenticated;

create or replace function public.get_my_discovery_deck_stats()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  eligible integer := 0;
  liked integer := 0;
  passed integer := 0;
  blocked integer := 0;
begin
  if uid is null then
    return jsonb_build_object('eligible', 0, 'liked', 0, 'passed', 0, 'blocked', 0);
  end if;

  select count(*)::integer into eligible
  from public.profiles p
  where p.id <> uid
    and p.account_status = 'active'
    and p.onboarding_completed = true
    and p.display_name is not null
    and btrim(p.display_name) <> ''
    and (
      coalesce(p.is_demo, false) = false
      or public.viewer_can_see_demo_profiles()
    );

  select count(*)::integer into liked
  from public.likes l
  join public.profiles p on p.id = l.liked_id
  where l.liker_id = uid
    and (
      coalesce(p.is_demo, false) = false
      or public.viewer_can_see_demo_profiles()
    );

  select count(*)::integer into passed
  from public.passes ps
  where ps.passer_id = uid;

  select count(*)::integer into blocked
  from public.blocks b
  where b.blocker_id = uid or b.blocked_id = uid;

  return jsonb_build_object(
    'eligible', eligible,
    'liked', liked,
    'passed', passed,
    'blocked', blocked
  );
end;
$$;

revoke all on function public.get_my_discovery_deck_stats() from public, anon;
grant execute on function public.get_my_discovery_deck_stats() to authenticated;

-- If the 4-arg preference function is already installed, keep it and hide demos there too.
-- The 1-arg function above is what the live database calls today.
do $hide_demo$
begin
  if exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'discovery_profiles_for_viewer'
      and pg_get_function_identity_arguments(p.oid) like '%p_genotypes%'
  ) then
    execute $fn$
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
      as $body$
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
          and (
            coalesce(p.is_demo, false) = false
            or public.viewer_can_see_demo_profiles()
          )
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
      $body$;
    $fn$;

    execute $wrap$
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
      as $body$
        select * from public.discovery_profiles_for_viewer(
          coalesce(max_rows, 50),
          null::public.genotype_type[],
          false,
          0
        );
      $body$;
    $wrap$;
  end if;
end
$hide_demo$;

notify pgrst, 'reload schema';
