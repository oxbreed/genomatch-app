import {
  InstrumentSerif_400Regular,
  InstrumentSerif_400Regular_Italic,
} from '@expo-google-fonts/instrument-serif';
import {
  InterTight_400Regular,
  InterTight_500Medium,
  InterTight_600SemiBold,
  InterTight_700Bold,
} from '@expo-google-fonts/inter-tight';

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
  LOGO_RED_DEEP,
  LOGO_RED_HOT,
  LOGO_RED_BRIGHT,
  BRAND_RED_SOFT,
  LOGO_GOLD,
  LOGO_GOLD_BRIGHT,
  LOGO_GOLD_DEEP,
  BRAND_BLACK,
  BRAND_BLACK_SOFT,
  METALLIC_GRAPHITE,
  METALLIC_SLATE,
  METALLIC_STEEL,
  METALLIC_SILVER,
  METALLIC_CHROME,
  CREAM,
  CREAM_TINT,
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
 * - Instrument Serif — editorial headlines
 * - Inter Tight — interface and body
 * - Helvetica / Roboto — system fallback if a face fails to load
 */
export const FONTS_TO_LOAD = {
  InstrumentSerif_400Regular,
  InstrumentSerif_400Regular_Italic,
  InterTight_400Regular,
  InterTight_500Medium,
  InterTight_600SemiBold,
  InterTight_700Bold,
} as const;
