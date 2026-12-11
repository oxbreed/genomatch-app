const REVIEW_EMAIL = 'genomatchreview@gmail.com';
const DEMO_EMAIL_SUFFIX = '@demo.genomatch.app';

export type DemoProfileFields = {
  display_name?: string | null;
  name?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  avatarUrl?: string | null;
  photos?: readonly (string | null)[] | null;
};

function demoName(value: string | null | undefined): boolean {
  const name = value?.trim() ?? '';
  return name.startsWith('Demo –') || name.startsWith('Demo -') || name.startsWith('Demo —');
}

function dicebearUrl(value: string | null | undefined): boolean {
  return (value ?? '').toLowerCase().includes('api.dicebear.com');
}

/** Apple review seed rows: name prefix, demo email domain, or Dicebear avatar. */
export function isDemoProfile(profile: DemoProfileFields): boolean {
  if (demoName(profile.display_name) || demoName(profile.name)) return true;
  const email = profile.email?.trim().toLowerCase() ?? '';
  if (email.endsWith(DEMO_EMAIL_SUFFIX)) return true;
  if (dicebearUrl(profile.avatar_url) || dicebearUrl(profile.avatarUrl)) return true;
  return (profile.photos ?? []).some((url) => dicebearUrl(url));
}

export function isAppReviewEmail(email: string | null | undefined): boolean {
  return email?.trim().toLowerCase() === REVIEW_EMAIL;
}

/** True only for the signed-in Apple review account. Pass getEmail in tests. */
export async function isAppReviewAccount(
  getEmail: () => Promise<string | null | undefined> = currentSessionEmail
): Promise<boolean> {
  return isAppReviewEmail(await getEmail());
}

export function filterHiddenDemoProfiles<T extends DemoProfileFields>(
  profiles: readonly T[],
  viewerIsReviewAccount: boolean
): T[] {
  if (viewerIsReviewAccount) return [...profiles];
  return profiles.filter((profile) => !isDemoProfile(profile));
}

async function currentSessionEmail(): Promise<string | null | undefined> {
  const { supabase } = await import('./supabase');
  const { data } = await supabase.auth.getSession();
  return data.session?.user?.email;
}
