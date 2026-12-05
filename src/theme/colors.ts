/** GenoMatch brand palette — mirror system: logo red/gold on brand black. */

// Sampled from the master ribbon mark (assets/genomatch-logo-master.png) so the
// UI and the logo are the same red and the same gold. Each family is the lit
// ribbon face, its specular highlight, and its shadow side.
export const LOGO_RED = '#C62222';
export const LOGO_RED_DEEP = '#8A0B0C';
export const LOGO_RED_HOT = '#E85050';
export const LOGO_GOLD = '#C99A4B';
export const LOGO_GOLD_BRIGHT = '#F3DC95';
export const LOGO_GOLD_DEEP = '#96651F';
/**
 * Former logo dark #0B0C0E. Black is removed. The nearest lighter brand
 * colour main already used for dark fills is red deep.
 */
export const BRAND_BLACK = LOGO_RED_DEEP;
/**
 * Former near-black #15171A. Black is removed. The nearest lighter brand
 * colour main already used for secondary fills and type is gold deep.
 */
export const BRAND_BLACK_SOFT = LOGO_GOLD_DEEP;
export const METALLIC_SILVER = '#B8BCC4';
export const METALLIC_CHROME = '#D4D8E0';
export const CREAM = '#FAF8F5';
export const CREAM_TINT = '#F0F1F3';
export const WHITE = '#FFFFFF';

// Backward-compatible aliases. Names are retained so existing imports keep
// compiling; every value now points at the mirror palette.
export const GOLD = LOGO_GOLD;
export const GOLD_BRIGHT = LOGO_GOLD_BRIGHT;
export const GOLD_DEEP = LOGO_GOLD_DEEP;
export const GLOSSY_RED = LOGO_RED;
export const GLOSSY_RED_DEEP = LOGO_RED_DEEP;
export const GLOSSY_RED_HOT = LOGO_RED_HOT;
export const INK = LOGO_GOLD_DEEP;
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
/** Red deep, the dark brand fill that replaced black tints. */
const RED_DEEP_RGB = '138, 11, 12';
/** Gold deep, the text colour that replaced black type. */
const GOLD_DEEP_RGB = '150, 101, 31';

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

export function redDeepAlpha(opacity: number): string {
  return `rgba(${RED_DEEP_RGB}, ${opacity})`;
}

export function goldDeepAlpha(opacity: number): string {
  return `rgba(${GOLD_DEEP_RGB}, ${opacity})`;
}

/** @deprecated Name kept so existing imports compile. This is no longer black. */
export function inkAlpha(opacity: number): string {
  return goldDeepAlpha(opacity);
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
  goldDeep: LOGO_GOLD_DEEP,
  glossyRed: LOGO_RED,
  glossyRedDeep: LOGO_RED_DEEP,
  glossyRedHot: LOGO_RED_HOT,
  ink: LOGO_GOLD_DEEP,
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
  text: LOGO_GOLD_DEEP,
  textMuted: LOGO_GOLD_DEEP,
  textSubtle: LOGO_GOLD_DEEP,

  /**
   * Secondary copy and section labels on paper. Metallic silver is a chrome
   * colour, not a text colour: at 1.8:1 on cream it reads as blank space.
   */
  label: LOGO_GOLD_DEEP,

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
  overlay: redDeepAlpha(0.72),
  overlayLight: redDeepAlpha(0.45),

  verified: LOGO_GOLD,
  error: '#A32D2D',
  errorBg: '#FFEBEE',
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

  darkTint: redDeepAlpha(0.44),
  darkBorder: 'rgba(250, 248, 245, 0.22)',
  darkSheen: ['rgba(201, 154, 75, 0.38)', 'rgba(255, 255, 255, 0.12)', 'transparent'] as [
    string,
    string,
    string,
  ],

  sheetTint: 'rgba(250, 248, 245, 0.58)',
  sheetBorder: 'rgba(201, 154, 75, 0.48)',

  backdropDark: redDeepAlpha(0.28),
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
  cta: [LOGO_RED_HOT, LOGO_RED, LOGO_RED_DEEP] as const,
  ctaSheen: [chromeAlpha(0.42), chromeAlpha(0.12), 'transparent'] as const,
  ctaStreak: ['transparent', chromeAlpha(0.35), 'transparent'] as const,
  ctaRim: [chromeAlpha(0.28), silverAlpha(0.08), 'transparent'] as const,
  goldCta: [LOGO_GOLD_BRIGHT, LOGO_GOLD, LOGO_GOLD_DEEP] as const,
  goldSheen: [chromeAlpha(0.35), chromeAlpha(0.08), 'transparent'] as const,
  ribbonBlend: [LOGO_RED, LOGO_RED_HOT, LOGO_GOLD, LOGO_GOLD_BRIGHT] as const,
  ribbonBlendSheen: [chromeAlpha(0.35), chromeAlpha(0.12), 'transparent'] as const,
  onboardingCta: [LOGO_RED_HOT, LOGO_RED, LOGO_RED_DEEP] as const,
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
