import { isSchemaFeatureUnavailable } from './schemaFeature';
import { supabase } from './supabase';
import { isCentreFresh, type TestingCentre } from './testingCentres';

const FIELDS =
  'id, name, city, country, address, phone, website, source_url, last_verified_at, status, tier, notes';

export async function fetchTestingCentres(): Promise<TestingCentre[]> {
  const { data, error } = await supabase
    .from('testing_centres')
    .select(FIELDS)
    .eq('status', 'active')
    .order('name', { ascending: true });

  if (error) {
    if (isSchemaFeatureUnavailable(error)) return [];
    throw error;
  }

  return ((data ?? []) as TestingCentre[])
    .filter((row) => isCentreFresh(row.last_verified_at));
}
