import { describe, expect, it } from 'vitest';
import {
  filterHiddenDemoProfiles,
  isAppReviewAccount,
  isAppReviewEmail,
  isDemoProfile,
} from './demoProfiles';

const amara = {
  display_name: 'Demo – Amara',
  avatar_url: 'https://api.dicebear.com/9.x/lorelei/png?seed=DemoAmara',
  email: 'demo1@demo.genomatch.app',
};

describe('isDemoProfile', () => {
  it('matches the en dash, hyphen, and em dash name prefixes', () => {
    expect(isDemoProfile({ display_name: 'Demo – Amara' })).toBe(true);
    expect(isDemoProfile({ name: 'Demo - Bode' })).toBe(true);
    expect(isDemoProfile({ display_name: 'Demo — Chioma' })).toBe(true);
    expect(isDemoProfile({ display_name: 'Amara Okafor' })).toBe(false);
  });

  it('matches the demo email domain and Dicebear avatars', () => {
    expect(isDemoProfile({ email: 'demo9@demo.genomatch.app' })).toBe(true);
    expect(isDemoProfile({ email: 'Demo9@DEMO.genomatch.app' })).toBe(true);
    expect(isDemoProfile({ email: 'person@genomatch.app' })).toBe(false);
    expect(
      isDemoProfile({ avatarUrl: 'https://api.dicebear.com/9.x/adventurer/png?seed=DemoBode' })
    ).toBe(true);
    expect(isDemoProfile({ photos: ['https://api.dicebear.com/9.x/lorelei/png?seed=DemoNia'] })).toBe(
      true
    );
    expect(isDemoProfile({ avatar_url: 'https://res.cloudinary.com/duivctvcp/image/upload/a.jpg' })).toBe(
      false
    );
  });
});

describe('isAppReviewAccount', () => {
  it('is true only for the Apple review email', async () => {
    expect(isAppReviewEmail('genomatchreview@gmail.com')).toBe(true);
    expect(isAppReviewEmail('GenoMatchReview@gmail.com')).toBe(true);
    expect(isAppReviewEmail('someone@gmail.com')).toBe(false);
    expect(isAppReviewEmail(null)).toBe(false);
    await expect(isAppReviewAccount(async () => 'genomatchreview@gmail.com')).resolves.toBe(true);
    await expect(isAppReviewAccount(async () => 'demo1@demo.genomatch.app')).resolves.toBe(false);
  });
});

describe('filterHiddenDemoProfiles', () => {
  it('hides demo rows from regular users and keeps them for the review account', () => {
    const people = [amara, { display_name: 'Ada Lovelace', email: 'ada@genomatch.app' }];
    expect(filterHiddenDemoProfiles(people, false).map((row) => row.display_name)).toEqual([
      'Ada Lovelace',
    ]);
    expect(filterHiddenDemoProfiles(people, true)).toHaveLength(2);
  });
});
