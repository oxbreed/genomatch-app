import { describe, expect, it } from 'vitest';
import {
  formatPreferredGenotypes,
  preferredGenotypesForEditor,
  preferredGenotypesForStorage,
  togglePreferredGenotype,
} from './genotypePreferences';

describe('preferred genotypes', () => {
  it('treats a missing preference as every letter in the editor', () => {
    expect(preferredGenotypesForEditor(null)).toEqual(['AA', 'AS', 'SS', 'AC', 'SC']);
    expect(formatPreferredGenotypes(null)).toBe('Any genotype');
  });

  it('stores a full selection as null and a partial selection as letters', () => {
    expect(preferredGenotypesForStorage(['AA', 'AS', 'SS', 'AC', 'SC'])).toBeNull();
    expect(preferredGenotypesForStorage(['SC', 'AA'])).toEqual(['AA', 'SC']);
  });

  it('refuses an empty selection', () => {
    expect(() => preferredGenotypesForStorage([])).toThrow(/at least one/i);
  });

  it('toggles one letter off without reordering the rest', () => {
    expect(togglePreferredGenotype(['AA', 'AS', 'SS', 'AC', 'SC'], 'SS')).toEqual([
      'AA',
      'AS',
      'AC',
      'SC',
    ]);
  });
});
