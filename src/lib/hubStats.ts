import { isSchemaFeatureUnavailable } from './schemaFeature';
import { supabase } from './supabase';

export type GenotypeHubStats = {
  matchCount: number;
};

/**
 * Same capped query Discover uses when no extra chips are selected.
 * Returns null when the 1.1 function is not on this database.
 */
export async function fetchGenotypeHubStats(): Promise<GenotypeHubStats | null> {
  const { data, error } = await supabase.rpc('genotype_hub_stats');
  if (error) {
    if (isSchemaFeatureUnavailable(error)) return null;
    throw error;
  }
  const row = (data ?? {}) as { match_count?: number };
  return { matchCount: Number(row.match_count ?? 0) };
}
