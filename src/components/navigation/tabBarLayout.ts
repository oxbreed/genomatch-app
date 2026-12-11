/** Clears the home indicator. The v2 bar sits 34px above the screen bottom. */
export const GENO_TAB_BAR_BOTTOM_MARGIN = 34;

/** Icon-and-label row inside the pill. GenoTabBar tabsRow uses this. */
export const GENO_TAB_BAR_TABS_ROW_HEIGHT = 60;

/** Padding above and below that row. GenoTabBar barInner uses this. */
export const GENO_TAB_BAR_PILL_PAD_V = 6;

/** Rendered pill height: 60 + 6 + 6. Same number as GenoTabBar barInner minHeight. */
export const GENO_TAB_BAR_PILL_HEIGHT = GENO_TAB_BAR_TABS_ROW_HEIGHT + GENO_TAB_BAR_PILL_PAD_V * 2;

/** Footprint of GenoTabBar — pill + bottom margin; main content must clear this zone. */
export const GENO_TAB_BAR_HEIGHT =
  GENO_TAB_BAR_PILL_HEIGHT + GENO_TAB_BAR_BOTTOM_MARGIN;

/** Glass shadow / float lift above the tab pill top edge. */
export const GENO_TAB_BAR_FLOAT_LIFT = 6;

/**
 * GenoDiscoverHeader footprint — keep in sync with `GenoDiscoverHeader` wrap styles.
 * Includes two-line preview subtitle, filter button row, and bottom rule.
 */
export const DISCOVERY_HEADER_HEIGHT = 132;

/** Visible gap between card bottom edge and tab bar top. */
export const DISCOVERY_CARD_TAB_GAP = 8;

/** Bottom inset for the discover deck (tab bar + float + breathing room). */
export const DISCOVERY_DECK_BOTTOM_INSET =
  GENO_TAB_BAR_HEIGHT + GENO_TAB_BAR_FLOAT_LIFT + DISCOVERY_CARD_TAB_GAP;

/** Floating glass action dock band height. */
export const DISCOVERY_CARD_ACTIONS_OVERLAY = 72;

/** Action dock inset from the card bottom edge. */
export const DISCOVERY_CARD_ACTIONS_LIFT = 14;

/** Glass swipe-up hint sits above the action dock. */
export const DISCOVERY_CARD_HINT_BOTTOM =
  DISCOVERY_CARD_ACTIONS_LIFT + DISCOVERY_CARD_ACTIONS_OVERLAY + 8;

/** Name / meta block above hint + actions. */
export const DISCOVERY_CARD_FOOTER_BOTTOM = DISCOVERY_CARD_HINT_BOTTOM + 36;

/** Visible gap between stacked cards at rest. */
export const DISCOVERY_STACK_PEEK = 6;

/** Corner radius for discover swipe cards. */
export const DISCOVERY_CARD_RADIUS = 26;

/** Gap between header rule and card top — close but not touching. */
export const DISCOVERY_HEADER_GAP = 6;

/** Card fills from Discover header down to just above the tab bar. */
export function getDiscoveryCardHeight(screenHeight: number): number {
  const reserved =
    DISCOVERY_HEADER_HEIGHT +
    DISCOVERY_HEADER_GAP +
    DISCOVERY_STACK_PEEK +
    DISCOVERY_DECK_BOTTOM_INSET;
  return Math.max(380, screenHeight - reserved);
}

/** Size the swipe card from the measured deck column (most accurate). */
export function getDiscoveryCardHeightFromDeck(deckColumnHeight: number): number {
  return Math.max(380, deckColumnHeight - DISCOVERY_STACK_PEEK);
}

/** @deprecated Actions overlay the card; kept for layout imports. */
export const DISCOVERY_CARD_ACTIONS_HEIGHT = DISCOVERY_CARD_ACTIONS_OVERLAY;
export const DISCOVERY_ACTIONS_ROW_HEIGHT = DISCOVERY_CARD_ACTIONS_OVERLAY;
export const DISCOVERY_TAB_BAR_INSET = GENO_TAB_BAR_HEIGHT + 2;

/**
 * Scroll and list padding that clears the floating tab pill, its shadow, and
 * the system inset. Never shorter than the 140 the Hub used before 6052925.
 */
export function tabSceneBottomPadding(safeBottom: number): number {
  const inset = Number.isFinite(safeBottom) ? Math.max(0, safeBottom) : 0;
  return Math.max(140, GENO_TAB_BAR_HEIGHT + GENO_TAB_BAR_FLOAT_LIFT + 32 + inset);
}

/** Floor used when a scene cannot read the safe-area inset. */
export const TAB_SCENE_BOTTOM_PADDING = tabSceneBottomPadding(0);
