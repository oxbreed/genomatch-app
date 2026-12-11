/** Discover shows the badge when genotype verification is on the profile row. */
export function isGenotypeVerified(row: {
  genotype_verified?: boolean | null;
  verification_status?: string | null;
}): boolean {
  return row.genotype_verified === true || row.verification_status === 'verified';
}
