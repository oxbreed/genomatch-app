import type { Genotype } from '../types/database';

export const GENOTYPE_IDS: Genotype[] = ['AA', 'AS', 'SS', 'AC', 'SC'];

/** Null in the database means the member set no limit. The editor shows every letter. */
export function preferredGenotypesForEditor(stored: readonly string[] | null | undefined): Genotype[] {
  if (!stored || stored.length === 0) return [...GENOTYPE_IDS];
  const known = stored.filter((value): value is Genotype =>
    (GENOTYPE_IDS as readonly string[]).includes(value)
  );
  return known.length > 0 ? known : [...GENOTYPE_IDS];
}

export function togglePreferredGenotype(current: readonly Genotype[], id: Genotype): Genotype[] {
  if (current.includes(id)) return current.filter((item) => item !== id);
  return GENOTYPE_IDS.filter((item) => item === id || current.includes(item));
}

/** All five letters are stored as null, which the discovery filter treats as every genotype. */
export function preferredGenotypesForStorage(selected: readonly Genotype[]): Genotype[] | null {
  if (selected.length === 0) {
    throw new Error('Choose at least one genotype you would like to meet.');
  }
  const ordered = GENOTYPE_IDS.filter((id) => selected.includes(id));
  return ordered.length === GENOTYPE_IDS.length ? null : ordered;
}

export function formatPreferredGenotypes(stored: readonly string[] | null | undefined): string {
  const selected = preferredGenotypesForEditor(stored);
  if (selected.length === GENOTYPE_IDS.length && (!stored || stored.length === 0)) {
    return 'Any genotype';
  }
  if (selected.length === GENOTYPE_IDS.length) return 'Any genotype';
  return selected.join(', ');
}
