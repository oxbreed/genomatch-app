import { describe, expect, it } from 'vitest';
import {
  applyPreferredGenotypeWrite,
  formatPreferredGenotypes,
  preferredGenotypesForEditor,
  preferredGenotypesForStorage,
  togglePreferredGenotype,
  withOpenToAllGenotypes,
} from './genotypePreferences';

describe('preferred genotypes', () => {
  it('treats a missing preference as every letter in the editor', () => {
    expect(preferredGenotypesForEditor(null)).toEqual(['AA', 'AS', 'SS', 'AC', 'SC']);
    expect(formatPreferredGenotypes(null)).toBe('Any genotype');
  });

  it('stores an empty list and a full selection as null', () => {
    expect(preferredGenotypesForStorage([])).toBeNull();
    expect(preferredGenotypesForStorage(['AA', 'AS', 'SS', 'AC', 'SC'])).toBeNull();
    expect(preferredGenotypesForStorage(['SC', 'AA'])).toEqual(['AA', 'SC']);
  });

  it('toggles one letter off without reordering the rest', () => {
    expect(togglePreferredGenotype(['AA', 'AS', 'SS', 'AC', 'SC'], 'SS')).toEqual([
      'AA',
      'AS',
      'AC',
      'SC',
    ]);
  });

  it('selects a letter when the list starts empty', () => {
    expect(togglePreferredGenotype([], 'AS')).toEqual(['AS']);
    expect(togglePreferredGenotype(['AS'], 'AA')).toEqual(['AA', 'AS']);
  });

  it('uses Open to all as every letter, stored as null', () => {
    expect(withOpenToAllGenotypes([])).toEqual(['AA', 'AS', 'SS', 'AC', 'SC']);
    expect(preferredGenotypesForStorage(withOpenToAllGenotypes([]))).toBeNull();
    expect(withOpenToAllGenotypes(['AA', 'AS', 'SS', 'AC', 'SC'])).toEqual([]);
  });
});

describe('onboarding preferred genotype save', () => {
  it('finishes when PostgREST reports the column is missing', async () => {
    for (const code of ['42703', 'PGRST204']) {
      const write = async () => ({
        error: { code, message: "Could not find the 'preferred_genotypes' column of 'profiles' in the schema cache" },
      });
      await expect(applyPreferredGenotypeWrite(['AA', 'AS'], write)).resolves.toBe(false);
    }
  });

  it('writes null for every genotype and the letters for a partial choice', async () => {
    const calls: Array<string[] | null> = [];
    const write = async (stored: string[] | null) => {
      calls.push(stored);
      return { error: null };
    };
    await expect(
      applyPreferredGenotypeWrite(['AA', 'AS', 'SS', 'AC', 'SC'], write)
    ).resolves.toBe(true);
    await expect(applyPreferredGenotypeWrite(['SC', 'AA'], write)).resolves.toBe(true);
    await expect(applyPreferredGenotypeWrite([], write)).resolves.toBe(true);
    expect(calls).toEqual([null, ['AA', 'SC'], null]);
  });

  it('still reports a real database error', async () => {
    await expect(
      applyPreferredGenotypeWrite(['AA'], async () => ({
        error: { code: '42501', message: 'permission denied for table profiles' },
      }))
    ).rejects.toThrow(/permission denied/);
  });
});
