export type IdentityReviewState = 'none' | 'pending' | 'verified' | 'rejected';

/** Map get_my_identity_status values. 'unverified' is none. 'approved' is verified. */
export function identityReviewState(status: string | null | undefined): IdentityReviewState {
  switch (status) {
    case 'pending':
      return 'pending';
    case 'verified':
    case 'approved':
      return 'verified';
    case 'rejected':
      return 'rejected';
    default:
      return 'none';
  }
}

/** A new live selfie is allowed only when nothing is in review. */
export function canCaptureIdentitySelfie(status: string | null | undefined): boolean {
  const state = identityReviewState(status);
  return state === 'none' || state === 'rejected';
}
