-- Live selfies are stored on profiles.identity_selfie_url by
-- submit_identity_verification. The admin review screen
-- (genomatch-admin app/moderation/page.tsx) lists public.moderation_queue
-- and shows excerpt as the photo address. queue_new_photos only watches
-- profiles.photos, so a selfie never appears there.
-- Not applied to the live database by this change.

create or replace function public.queue_identity_selfie()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  selfie text;
begin
  selfie := btrim(coalesce(new.identity_selfie_url, ''));
  if selfie = '' then
    return new;
  end if;

  if tg_op = 'UPDATE' and new.identity_selfie_url is not distinct from old.identity_selfie_url then
    return new;
  end if;

  insert into public.moderation_queue (subject_type, subject_id, author_id, category, excerpt)
  values (
    'photo',
    new.id,
    new.id,
    'photo_review',
    left('Live selfie: ' || selfie, 280)
  );

  return new;
end;
$$;

drop trigger if exists queue_identity_selfie_after_write on public.profiles;

create trigger queue_identity_selfie_after_write
  after insert or update of identity_selfie_url on public.profiles
  for each row execute function public.queue_identity_selfie();

-- Existing submissions already have a URL. Queue each one once.
insert into public.moderation_queue (subject_type, subject_id, author_id, category, excerpt)
select
  'photo',
  p.id,
  p.id,
  'photo_review',
  left('Live selfie: ' || btrim(p.identity_selfie_url), 280)
from public.profiles p
where btrim(coalesce(p.identity_selfie_url, '')) <> ''
  and not exists (
    select 1
    from public.moderation_queue q
    where q.author_id = p.id
      and q.category = 'photo_review'
      and q.excerpt like '%' || btrim(p.identity_selfie_url) || '%'
  );
