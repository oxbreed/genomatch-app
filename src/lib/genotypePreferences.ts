import type { Genotype } from '../types/database';
import { isSchemaFeatureUnavailable } from './schemaFeature';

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

/** Selects every letter, which is stored as null. Tapping it again clears the list. */
export function withOpenToAllGenotypes(current: readonly Genotype[]): Genotype[] {
  return current.length === GENOTYPE_IDS.length ? [] : [...GENOTYPE_IDS];
}

type GenotypeWrite = {
  error: { code?: string | null; message?: string | null } | null;
};

/**
 * Onboarding save for preferred_genotypes.
 * A missing column (42703 / PGRST204) does not throw, so setup can finish
 * on a database that does not have the 1.1 migration yet.
 */
export async function applyPreferredGenotypeWrite(
  selected: readonly Genotype[],
  write: (stored: Genotype[] | null) => Promise<GenotypeWrite>
): Promise<boolean> {
  const stored = preferredGenotypesForStorage(selected);
  const { error } = await write(stored);
  if (!error) return true;
  if (isSchemaFeatureUnavailable(error)) return false;
  throw new Error(error.message ?? 'Could not save your genotype preference.');
}

/** Empty and all five are stored as null: no genotype filter, so Discover shows everyone. */
export function preferredGenotypesForStorage(selected: readonly Genotype[]): Genotype[] | null {
  const ordered = GENOTYPE_IDS.filter((id) => selected.includes(id));
  if (ordered.length === 0 || ordered.length === GENOTYPE_IDS.length) return null;
  return ordered;
}

export function formatPreferredGenotypes(stored: readonly string[] | null | undefined): string {
  const selected = preferredGenotypesForEditor(stored);
  if (selected.length === GENOTYPE_IDS.length && (!stored || stored.length === 0)) {
    return 'Any genotype';
  }
  if (selected.length === GENOTYPE_IDS.length) return 'Any genotype';
  return selected.join(', ');
}
