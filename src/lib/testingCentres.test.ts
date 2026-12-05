import { describe, expect, it } from 'vitest';
import { centreMatchesQuery, isCentreFresh, sortCentresByCity, type TestingCentre } from './testingCentres';

const lagos: TestingCentre = {
  id: '1',
  name: 'Lagos centre',
  city: 'Lagos',
  country: 'NG',
  address: 'Idi-Araba',
  phone: null,
  website: null,
  source_url: 'https://example.com/lagos',
  last_verified_at: '2026-12-05',
};

const london: TestingCentre = {
  ...lagos,
  id: '2',
  name: 'London centre',
  city: 'London',
  country: 'GB',
  address: 'Hornsey Street',
};

describe('testing centres', () => {
  it('hides a row last checked more than 12 months ago', () => {
    expect(isCentreFresh('2026-12-05', Date.parse('2026-12-05'))).toBe(true);
    expect(isCentreFresh('2024-01-01', Date.parse('2026-12-05'))).toBe(false);
  });

  it('sorts the viewer city ahead of a distant city', () => {
    const sorted = sortCentresByCity([london, lagos], 'Lagos');
    expect(sorted.map((row) => row.city)).toEqual(['Lagos', 'London']);
  });

  it('matches free-text search on name and address', () => {
    expect(centreMatchesQuery(lagos, 'idi-araba')).toBe(true);
    expect(centreMatchesQuery(lagos, 'manchester')).toBe(false);
  });
});
