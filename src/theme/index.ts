import {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
} from '@expo-google-fonts/montserrat';

export {
  COLORS,
  GLASS,
  MIRROR_GRADIENTS,
  MIRROR_RED_TEXT,
  ACCENT_GOLD_TEXT,
  redAlpha,
  inkAlpha,
  redDeepAlpha,
  goldDeepAlpha,
  goldAlpha,
  creamAlpha,
  silverAlpha,
  chromeAlpha,
  LOGO_RED,
  LOGO_RED_HOT,
  LOGO_RED_BRIGHT,
  BRAND_RED_SOFT,
  LOGO_GOLD,
  LOGO_GOLD_BRIGHT,
  GOLD_SURFACE,
  TEXT_SLATE,
  TEXT_MUTED,
  BRAND_BLACK,
  BRAND_BLACK_SOFT,
  METALLIC_GRAPHITE,
  METALLIC_SLATE,
  METALLIC_STEEL,
  METALLIC_SILVER,
  METALLIC_CHROME,
  CREAM,
  CREAM_TINT,
  SPLASH_BLACK,
  GOLD,
  GOLD_BRIGHT,
  GOLD_DEEP,
  GLOSSY_RED,
  INK,
  LINEN,
  MINT,
  WHITE,
} from './colors';
export { TYPOGRAPHY, FONT_FAMILY, FONT_ROLE, SYSTEM_FONT } from './typography';
export { RADIUS, SHADOWS } from './shadows';
export { SPACING } from './spacing';
export { SCENE } from './sceneLayout';
export { MOTION } from './motion';
export type { MirrorActionKind, MirrorIconTone } from './mirrorActions';
export { MIRROR_ACTION, mirrorActionShadow } from './mirrorActions';

/**
 * Load with `useFonts(FONTS_TO_LOAD)` in App.tsx before rendering UI.
 *
 * Typography hierarchy:
 * - Gotham Rounded (Montserrat stand-in) — primary UI
 * - Proxima Nova (Montserrat ExtraBold stand-in) — marketing / editorial
 * - Helvetica / Roboto — system nav (no load required)
 */
export const FONTS_TO_LOAD = {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
} as const;
