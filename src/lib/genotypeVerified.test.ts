import { describe, expect, it } from 'vitest';
import { isGenotypeVerified } from './genotypeVerified';

describe('isGenotypeVerified', () => {
  it('shows the Discover badge for a verified genotype', () => {
    expect(isGenotypeVerified({ genotype_verified: true, verification_status: 'unverified' })).toBe(true);
    expect(isGenotypeVerified({ genotype_verified: false, verification_status: 'verified' })).toBe(true);
  });

  it('hides the badge when neither field is verified', () => {
    expect(isGenotypeVerified({ genotype_verified: false, verification_status: 'unverified' })).toBe(false);
    expect(isGenotypeVerified({})).toBe(false);
  });
});
