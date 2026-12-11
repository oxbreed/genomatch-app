-- Run after 20261205120000_genotype_preferences.sql and
-- 20261211140000_testing_centres_west_africa.sql, against a disposable database.
-- Not applied to the live project.
-- psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/genotype_preference_filter.sql

do $$
begin
  if public.genotype_preference_allows('AA'::public.genotype_type, null) is distinct from true then
    raise exception 'null preference must allow every genotype';
  end if;

  if public.genotype_preference_allows(
    'SS'::public.genotype_type,
    array['AA', 'AS']::public.genotype_type[]
  ) then
    raise exception 'SS must be excluded when the preference is AA and AS';
  end if;

  if public.genotype_preference_allows(
    'AS'::public.genotype_type,
    array['AA', 'AS']::public.genotype_type[]
  ) is distinct from true then
    raise exception 'AS must be included when the preference lists AS';
  end if;

  if public.genotype_preference_allows(
    null,
    array['AA']::public.genotype_type[]
  ) then
    raise exception 'a missing genotype must not satisfy a limited preference';
  end if;

  if public.gender_matches_interest('Female', array['men']) then
    raise exception 'Female must not match a men-only preference';
  end if;

  if public.gender_matches_interest('Female', array['women']) is distinct from true then
    raise exception 'Female must match women';
  end if;

  if public.gender_matches_interest('Female', null) is distinct from true then
    raise exception 'a null interest list means no gender limit';
  end if;

  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'discovery_profiles_for_viewer'
      and pg_get_function_identity_arguments(p.oid) = 'max_rows integer'
  ) then
    raise exception 'store builds need discovery_profiles_for_viewer(integer)';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'testing_centres'
      and policyname = 'testing_centres_read_fresh'
      and cmd = 'SELECT'
  ) then
    raise exception 'testing centres must be readable only through the fresh-row policy';
  end if;
end $$;
