/** GenoMatch brand palette — mirror system: logo red/gold on brand black. */

// Sampled from the master ribbon mark (assets/genomatch-logo-master.png) so the
// UI and the logo are the same red and the same gold. Each family is the lit
// ribbon face, its specular highlight, and its shadow side.
export const LOGO_RED = '#C62222';
export const LOGO_RED_HOT = '#E85050';
export const LOGO_GOLD = '#C99A4B';
export const LOGO_GOLD_BRIGHT = '#F3DC95';
/** Gold card, pill, number well, and highlighted-row fill. Flat logo gold; shine sits on top. */
export const GOLD_SURFACE = LOGO_GOLD;
/** Former dark fills. Black and brown-red are gone; slick logo red takes that role. */
export const BRAND_BLACK = LOGO_RED;
export const BRAND_BLACK_SOFT = LOGO_RED;
/** Reading colour. One token so a later swap is a single edit. */
export const TEXT_SLATE = '#4A505A';
export const TEXT_MUTED = '#6B717C';
export const METALLIC_SILVER = '#B8BCC4';
export const METALLIC_CHROME = '#D4D8E0';
export const CREAM = '#FAF8F5';
/** Splash and the Sign In screen only. Every other surface stays off black. */
export const SPLASH_BLACK = '#0B0C0E';
export const CREAM_TINT = '#F0F1F3';
export const WHITE = '#FFFFFF';

// Backward-compatible aliases. Names are retained so existing imports keep
// compiling; every value now points at the mirror palette.
export const GOLD = LOGO_GOLD;
export const GOLD_BRIGHT = LOGO_GOLD_BRIGHT;
export const GOLD_DEEP = LOGO_RED;
export const GLOSSY_RED = LOGO_RED;
export const GLOSSY_RED_DEEP = LOGO_RED;
export const GLOSSY_RED_HOT = LOGO_RED_HOT;
export const INK = TEXT_SLATE;
export const LINEN = CREAM;
export const MINT = CREAM_TINT;

/** Backup mirror-chrome names → canonical palette (same pattern as forest/sage). */
export const LOGO_RED_BRIGHT = LOGO_RED_HOT;
export const BRAND_RED_SOFT = LOGO_RED_HOT;
export const METALLIC_GRAPHITE = BRAND_BLACK_SOFT;
export const METALLIC_SLATE = BRAND_BLACK_SOFT;
export const METALLIC_STEEL = METALLIC_SILVER;

const CREAM_RGB = '250, 248, 245';
const RED_RGB = '198, 34, 34';
const GOLD_RGB = '201, 154, 75';
const SILVER_RGB = '184, 188, 196';
const CHROME_RGB = '212, 216, 224';

export function redAlpha(opacity: number): string {
  return `rgba(${RED_RGB}, ${opacity})`;
}

export function goldAlpha(opacity: number): string {
  return `rgba(${GOLD_RGB}, ${opacity})`;
}

export function creamAlpha(opacity: number): string {
  return `rgba(${CREAM_RGB}, ${opacity})`;
}

export function silverAlpha(opacity: number): string {
  return `rgba(${SILVER_RGB}, ${opacity})`;
}

export function chromeAlpha(opacity: number): string {
  return `rgba(${CHROME_RGB}, ${opacity})`;
}

/** @deprecated Name kept so existing imports compile. Scrims are a chrome tint, not black or brown. */
export function inkAlpha(opacity: number): string {
  return chromeAlpha(opacity);
}

export function redDeepAlpha(opacity: number): string {
  return redAlpha(opacity);
}

export function goldDeepAlpha(opacity: number): string {
  return goldAlpha(opacity);
}

/** Semantic color tokens — use these in UI code */
export const COLORS = {
  // Brand
  logoRed: LOGO_RED,
  logoGold: LOGO_GOLD,
  brandBlack: BRAND_BLACK,
  /** Lighter than the logo dark. Chips, avatar fills, and secondary dark surfaces. */
  blackSoft: BRAND_BLACK_SOFT,
  metallicSilver: METALLIC_SILVER,
  metallicChrome: METALLIC_CHROME,
  metallicGraphite: BRAND_BLACK_SOFT,
  metallicSlate: BRAND_BLACK_SOFT,
  cream: CREAM,

  // Legacy keys retained for compatibility (mapped to mirror palette)
  gold: LOGO_GOLD,
  goldBright: LOGO_GOLD_BRIGHT,
  goldSurface: GOLD_SURFACE,
  goldDeep: LOGO_RED,
  glossyRed: LOGO_RED,
  glossyRedDeep: LOGO_RED,
  glossyRedHot: LOGO_RED_HOT,
  ink: TEXT_SLATE,
  linen: CREAM,
  mint: CREAM_TINT,
  white: WHITE,

  /** @deprecated Use cream — kept for gradual migration */
  ivory: CREAM,

  forest: BRAND_BLACK,
  forestDeep: BRAND_BLACK,
  sage: METALLIC_SILVER,

  background: BRAND_BLACK,
  surface: WHITE,
  tabBar: BRAND_BLACK,
  splash: BRAND_BLACK,
  hero: BRAND_BLACK_SOFT,

  // Default type is ink, because the signed-in app is cream paper. Anything
  // drawn on brand black or on a photo must ask for the onDark variants; the
  // default reading cream is how detail rows went invisible on cream cards.
  text: TEXT_SLATE,
  textMuted: TEXT_MUTED,
  textSubtle: TEXT_MUTED,

  /**
   * Secondary copy and section labels on paper. Metallic silver is a chrome
   * colour, not a text colour: at 1.8:1 on cream it reads as blank space.
   */
  label: TEXT_MUTED,

  textOnDark: CREAM,
  textOnInk: CREAM,
  textMutedOnDark: 'rgba(250, 248, 245, 0.72)',
  textSubtleOnDark: 'rgba(250, 248, 245, 0.45)',

  border: silverAlpha(0.45),
  borderLight: 'rgba(184, 188, 196, 0.4)',
  borderOnDark: 'rgba(250, 248, 245, 0.12)',

  chip: CREAM_TINT,
  chipSolid: BRAND_BLACK_SOFT,
  chipFill: 'rgba(240, 241, 243, 0.85)',
  cta: LOGO_GOLD,
  overlay: chromeAlpha(0.72),
  overlayLight: chromeAlpha(0.45),

  verified: LOGO_GOLD,
  error: LOGO_RED,
  errorBg: CREAM_TINT,
} as const;

/** Liquid Glass surface tokens — brand colors with translucent gloss */
export const GLASS = {
  lightTint: 'rgba(255, 255, 255, 0.38)',
  lightBorder: 'rgba(255, 255, 255, 0.82)',
  lightSheen: ['rgba(255, 255, 255, 0.92)', 'rgba(255, 255, 255, 0.28)', 'transparent'] as [
    string,
    string,
    string,
  ],

  linenTint: 'rgba(250, 248, 245, 0.48)',
  linenBorder: 'rgba(201, 154, 75, 0.42)',
  linenSheen: ['rgba(255, 255, 255, 0.72)', 'rgba(201, 154, 75, 0.14)', 'transparent'] as [
    string,
    string,
    string,
  ],

  darkTint: chromeAlpha(0.44),
  darkBorder: 'rgba(250, 248, 245, 0.22)',
  darkSheen: ['rgba(201, 154, 75, 0.38)', 'rgba(255, 255, 255, 0.12)', 'transparent'] as [
    string,
    string,
    string,
  ],

  sheetTint: 'rgba(250, 248, 245, 0.58)',
  sheetBorder: 'rgba(201, 154, 75, 0.48)',

  backdropDark: chromeAlpha(0.28),
  backdropLight: 'rgba(250, 248, 245, 0.18)',

  topRule: ['transparent', 'rgba(201, 154, 75, 0.85)', 'transparent'] as [string, string, string],
  edgeHighlight: 'rgba(255, 255, 255, 0.62)',
  rimHighlight: ['rgba(255, 255, 255, 0.55)', 'rgba(255, 255, 255, 0.08)', 'transparent'] as [
    string,
    string,
    string,
  ],

  /** Floating tab bar — light liquid glass (iOS / Instagram style) */
  tabBarTint: 'rgba(255, 255, 255, 0.84)',
  tabBarBorder: 'rgba(255, 255, 255, 0.55)',
  tabBarSheen: ['rgba(255, 255, 255, 0.92)', 'rgba(255, 255, 255, 0.28)', 'transparent'] as [
    string,
    string,
    string,
  ],
  tabBarIndicator: 'rgba(201, 154, 75, 0.18)',

  /** Flat controls that mimic glass without blur (chips, legacy inputs) */
  insetFill: 'rgba(255, 255, 255, 0.58)',
  insetBorder: 'rgba(255, 255, 255, 0.72)',
  insetActiveFill: 'rgba(201, 154, 75, 0.2)',
  insetActiveBorder: 'rgba(201, 154, 75, 0.55)',
} as const;

export const MIRROR_GRADIENTS = {
  cta: [LOGO_RED_HOT, LOGO_RED, LOGO_RED] as const,
  ctaSheen: [chromeAlpha(0.42), chromeAlpha(0.12), 'transparent'] as const,
  ctaStreak: ['transparent', chromeAlpha(0.35), 'transparent'] as const,
  ctaRim: [chromeAlpha(0.28), silverAlpha(0.08), 'transparent'] as const,
  goldCta: [LOGO_GOLD_BRIGHT, LOGO_GOLD, LOGO_GOLD] as const,
  goldSheen: [chromeAlpha(0.35), chromeAlpha(0.08), 'transparent'] as const,
  ribbonBlend: [LOGO_RED, LOGO_RED_HOT, LOGO_GOLD, LOGO_GOLD_BRIGHT] as const,
  ribbonBlendSheen: [chromeAlpha(0.35), chromeAlpha(0.12), 'transparent'] as const,
  onboardingCta: [LOGO_RED_HOT, LOGO_RED, LOGO_RED] as const,
  onboardingCtaSheen: [chromeAlpha(0.22), chromeAlpha(0.06), 'transparent'] as const,
  chromeGloss: [chromeAlpha(0.2), silverAlpha(0.06), 'transparent'] as const,
} as const;

export const MIRROR_RED_TEXT = {
  color: LOGO_RED_HOT,
  textShadowColor: redAlpha(0.45),
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 10,
} as const;

export const ACCENT_GOLD_TEXT = {
  color: LOGO_GOLD,
  textShadowColor: goldAlpha(0.4),
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 8,
} as const;
