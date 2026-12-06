import { describe, expect, it } from 'vitest';
import { isSchemaFeatureUnavailable } from './schemaFeature';

describe('isSchemaFeatureUnavailable', () => {
  it('treats a missing column as unavailable', () => {
    expect(isSchemaFeatureUnavailable({ code: '42703', message: 'column preferred_genotypes does not exist' })).toBe(
      true
    );
    expect(
      isSchemaFeatureUnavailable({
        code: 'PGRST204',
        message: "Could not find the 'preferred_genotypes' column of 'profiles' in the schema cache",
      })
    ).toBe(true);
  });

  it('treats a missing function as unavailable', () => {
    expect(
      isSchemaFeatureUnavailable({
        code: 'PGRST202',
        message: 'Could not find the function public.genotype_hub_stats in the schema cache',
      })
    ).toBe(true);
    expect(
      isSchemaFeatureUnavailable({
        code: '42883',
        message: 'function discovery_profiles_for_viewer(integer, genotype_type[], boolean, integer) does not exist',
      })
    ).toBe(true);
  });

  it('treats a missing table as unavailable', () => {
    expect(
      isSchemaFeatureUnavailable({
        code: 'PGRST205',
        message: "Could not find the table 'public.testing_centres' in the schema cache",
      })
    ).toBe(true);
    expect(isSchemaFeatureUnavailable({ code: '42P01', message: 'relation "testing_centres" does not exist' })).toBe(
      true
    );
  });

  it('does not hide a real failure', () => {
    expect(isSchemaFeatureUnavailable(null)).toBe(false);
    expect(isSchemaFeatureUnavailable({ code: '42501', message: 'permission denied for table profiles' })).toBe(
      false
    );
    expect(isSchemaFeatureUnavailable({ code: '23514', message: 'new row violates check constraint' })).toBe(false);
  });
});
