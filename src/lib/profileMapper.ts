import { COLORS, LOGO_GOLD, LOGO_RED } from '../theme';
import type { DiscoveryProfile, DistanceBand, Genotype, ProfileRow } from '../types/database';
import { computeLifestyleMatch } from './lifestyleMatch';
import { isNewMember, resolvePresenceState } from './presence';
import { ageFromDateOfBirth } from './validation';

export { ageFromDateOfBirth };

const GRADIENTS: [string, string][] = [
  [LOGO_RED, COLORS.brandBlack],
  [LOGO_GOLD, COLORS.blackSoft],
  [LOGO_RED, COLORS.brandBlack],
  [LOGO_GOLD, COLORS.blackSoft],
  [LOGO_RED, COLORS.hero],
];

export function gradientFromId(id: string): [string, string] {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash + id.charCodeAt(i) * (i + 1)) % 1000;
  }
  return GRADIENTS[hash % GRADIENTS.length];
}

/** Stock demo portraits must not render in preview or release. */
function isDemoPortrait(url: string): boolean {
  return url.includes('genomatch.app/demo/');
}

/** Ordered gallery URLs; avatar_url is always first when present. */
export function resolveProfilePhotos(
  avatarUrl: string | null,
  photos: string[] | null | undefined
): string[] {
  const fromColumn = (photos ?? [])
    .map((u) => u?.trim())
    .filter((u): u is string => Boolean(u) && !isDemoPortrait(u));
  const avatar = avatarUrl?.trim();
  const safeAvatar = avatar && !isDemoPortrait(avatar) ? avatar : '';

  if (fromColumn.length > 0) {
    if (safeAvatar && fromColumn[0] !== safeAvatar) {
      const rest = fromColumn.filter((u) => u !== safeAvatar);
      return [safeAvatar, ...rest];
    }
    return fromColumn;
  }

  return safeAvatar ? [safeAvatar] : [];
}

export function isGenotypeVerified(row: Pick<ProfileRow, 'genotype_verified' | 'verification_status'>): boolean {
  return row.genotype_verified === true || row.verification_status === 'verified';
}

export function mapProfileRow(
  row: ProfileRow,
  viewerGenotype: Genotype | null,
  options?: {
    distanceBand?: DistanceBand | null;
    viewerInterests?: readonly string[] | null;
    viewerRelationshipGoal?: string | null;
  }
): DiscoveryProfile {
  const genotype = row.genotype ?? 'AA';
  const photos = resolveProfilePhotos(row.avatar_url, row.photos);
  return {
    id: row.id,
    name: row.display_name?.trim() || 'GenoMatch Member',
    age: ageFromDateOfBirth(row.date_of_birth),
    city: row.city?.trim() || 'Nearby',
    gender: row.gender ?? null,
    distanceBand: options?.distanceBand ?? null,
    genotype,
    lifestyleMatch: computeLifestyleMatch(
      options?.viewerInterests,
      row.interests,
      options?.viewerRelationshipGoal,
      row.relationship_goal
    ),
    bio: row.bio?.trim() || '',
    interests: row.interests ?? [],
    gradient: gradientFromId(row.id),
    avatarUrl: photos[0] ?? row.avatar_url,
    photos,
    relationshipGoal: row.relationship_goal,
    genotypeVerified: isGenotypeVerified(row),
    verificationStatus: row.verification_status ?? 'unverified',
    heightCm: row.height_cm ?? null,
    religion: row.religion ?? null,
    drinkingStatus: row.drinking_status ?? null,
    smokingStatus: row.smoking_status ?? null,
    educationStatus: row.education_status ?? null,
    presenceState: resolvePresenceState(row.last_active_at),
    isNewMember: isNewMember(row.created_at),
    createdAt: row.created_at ?? null,
  };
}
