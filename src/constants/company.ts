/** The person who operates GenoMatch on the App Store and Google Play. */
export const GENOMATCH_OPERATOR_NAME = 'Olusegun Ayodele Adedoyin';

/**
 * Older screens imported a parent company. The operator is the individual above.
 * This alias stays so those imports compile.
 */
export const OXBREED_PARENT = {
  legalName: GENOMATCH_OPERATOR_NAME,
} as const;

/** Legal operator and data controller for the GenoMatch app. */
export const GENOMATCH_COMPANY = {
  legalName: GENOMATCH_OPERATOR_NAME,
  registration: '',
  jurisdiction: 'Nigeria',
  locationLine: `operated by ${GENOMATCH_OPERATOR_NAME}`,
  contactEmail: 'hello@genomatch.app',
  privacyEmail: 'privacy@genomatch.app',
  website: 'genomatch.app',
  privacyUrl: 'https://www.genomatch.app/privacy',
  supportUrl: 'https://www.genomatch.app/support',
  deleteAccountUrl: 'https://www.genomatch.app/delete-account',
  parentLegalName: GENOMATCH_OPERATOR_NAME,
} as const;

export const GENOMATCH_OPERATOR_INTRO = GENOMATCH_OPERATOR_NAME;

export const GENOMATCH_CONTACT_LINE = `${GENOMATCH_COMPANY.contactEmail} · ${GENOMATCH_COMPANY.website} · ${GENOMATCH_COMPANY.locationLine}`;

/** Short operator line for About / Profile footer. */
export const GENOMATCH_ABOUT_LINE = `Operated by ${GENOMATCH_OPERATOR_NAME} · ${GENOMATCH_COMPANY.contactEmail} · ${GENOMATCH_COMPANY.website}`;

export const GENOMATCH_PARENT_LINE = `Operated by ${GENOMATCH_OPERATOR_NAME}`;

export const GENOMATCH_PRIVACY_URL = GENOMATCH_COMPANY.privacyUrl;

export const GENOMATCH_SUPPORT_URL = GENOMATCH_COMPANY.supportUrl;
export const GENOMATCH_DELETE_ACCOUNT_URL = GENOMATCH_COMPANY.deleteAccountUrl;
