import { isDemoProfile, isAppReviewAccount } from './demoProfiles';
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
  let matchCount = Number(row.match_count ?? 0);
  if (!(await isAppReviewAccount())) {
    matchCount = Math.max(0, matchCount - (await countDemoDiscoveryRows()));
  }
  return { matchCount };
}

async function countDemoDiscoveryRows(): Promise<number> {
  let rpc = await supabase.rpc('discovery_profiles_for_viewer', {
    max_rows: 100,
    p_genotypes: null,
    p_verified_only: false,
    p_offset: 0,
  });
  if (rpc.error && isSchemaFeatureUnavailable(rpc.error)) {
    rpc = await supabase.rpc('discovery_profiles_for_viewer', { max_rows: 100 });
  }
  if (rpc.error || !Array.isArray(rpc.data)) return 0;
  return (rpc.data as { display_name?: string | null; photos?: string[] | null }[]).filter((row) =>
    isDemoProfile(row)
  ).length;
}
