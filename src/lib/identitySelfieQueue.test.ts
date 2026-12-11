import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const sql = readFileSync(
  resolve(process.cwd(), 'supabase/migrations/20261211120000_queue_identity_selfies.sql'),
  'utf8'
);

describe('identity selfie review queue', () => {
  it('queues identity_selfie_url for the admin moderation screen', () => {
    expect(sql).toContain('queue_identity_selfie');
    expect(sql).toContain('identity_selfie_url');
    expect(sql).toContain("'photo_review'");
    expect(sql).toContain("'Live selfie: '");
    expect(sql).toContain('insert into public.moderation_queue');
  });

  it('backfills selfies that are already stored', () => {
    expect(sql).toContain('from public.profiles p');
    expect(sql).toContain('not exists');
  });
});
