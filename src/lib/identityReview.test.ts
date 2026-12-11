import { describe, expect, it } from 'vitest';
import { canCaptureIdentitySelfie, identityReviewState } from './identityReview';

describe('identityReviewState', () => {
  it('treats unverified and empty as none', () => {
    expect(identityReviewState('unverified')).toBe('none');
    expect(identityReviewState(null)).toBe('none');
    expect(identityReviewState(undefined)).toBe('none');
    expect(identityReviewState('')).toBe('none');
  });

  it('maps pending, verified, approved, and rejected', () => {
    expect(identityReviewState('pending')).toBe('pending');
    expect(identityReviewState('verified')).toBe('verified');
    expect(identityReviewState('approved')).toBe('verified');
    expect(identityReviewState('rejected')).toBe('rejected');
  });
});

describe('canCaptureIdentitySelfie', () => {
  it('allows a capture only when status is none or rejected', () => {
    expect(canCaptureIdentitySelfie('unverified')).toBe(true);
    expect(canCaptureIdentitySelfie('rejected')).toBe(true);
    expect(canCaptureIdentitySelfie('pending')).toBe(false);
    expect(canCaptureIdentitySelfie('verified')).toBe(false);
    expect(canCaptureIdentitySelfie('approved')).toBe(false);
  });
});
