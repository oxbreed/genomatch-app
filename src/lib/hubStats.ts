import { supabase } from './supabase';

export type GenotypeHubStats = {
  matchCount: number;
};

/** Same capped query Discover uses when no extra chips are selected. */
export async function fetchGenotypeHubStats(): Promise<GenotypeHubStats> {
  const { data, error } = await supabase.rpc('genotype_hub_stats');
  if (error) throw error;
  const row = (data ?? {}) as { match_count?: number };
  return { matchCount: Number(row.match_count ?? 0) };
}
