import { describe, expect, it } from 'vitest';
import {
  centreMatchesQuery,
  groupTestingCentres,
  isCentreFresh,
  sortCentresByCity,
  type TestingCentre,
} from './testingCentres';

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

const accra: TestingCentre = {
  ...lagos,
  id: '2',
  name: 'Accra centre',
  city: 'Accra',
  country: 'GH',
  address: 'Korle Bu',
};

const dakar: TestingCentre = {
  ...lagos,
  id: '3',
  name: 'Dakar centre',
  city: 'Dakar',
  country: 'SN',
  address: null,
};

describe('testing centres', () => {
  it('hides a row last checked more than 12 months ago', () => {
    expect(isCentreFresh('2026-12-05', Date.parse('2026-12-05'))).toBe(true);
    expect(isCentreFresh('2024-01-01', Date.parse('2026-12-05'))).toBe(false);
  });

  it('sorts the viewer city ahead of a distant city', () => {
    const sorted = sortCentresByCity([accra, lagos], 'Lagos');
    expect(sorted.map((row) => row.city)).toEqual(['Lagos', 'Accra']);
  });

  it('puts Nigeria first and groups the other countries by name', () => {
    const grouped = groupTestingCentres([dakar, accra, lagos], 'Lagos');
    expect(grouped.nigeria.map((row) => row.city)).toEqual(['Lagos']);
    expect(grouped.westAfrica.map((group) => group.title)).toEqual(['Ghana', 'Senegal']);
    expect(grouped.westAfrica[0]?.centres.map((row) => row.city)).toEqual(['Accra']);
  });

  it('matches free-text search on name and address', () => {
    expect(centreMatchesQuery(lagos, 'idi-araba')).toBe(true);
    expect(centreMatchesQuery(lagos, 'manchester')).toBe(false);
    expect(centreMatchesQuery(accra, 'ghana')).toBe(true);
  });
});
