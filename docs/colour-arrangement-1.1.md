# Colour arrangement: main at 8fc88ec compared with this branch

Black and near-black are removed. Every other colour stays in the place `main` used it. A changed row is only “black removed →” a lighter brand colour `main` already used for that kind of element.

| Surface / component | Original on main `8fc88ec` | New on this branch | Changed? |
| --- | --- | --- | --- |
| App background token | `COLORS.background` = `BRAND_BLACK` `#0B0C0E` (`src/theme/colors.ts`) | `COLORS.background` = red deep `#8A0B0C` | black removed → red deep (dark fill) |
| Signed-in screen paper | `COLORS.cream` / `COLORS.linen` `#FAF8F5` (`screens/MainTabs.tsx`, Discover) | same cream `#FAF8F5` | no |
| Splash | `COLORS.splash` = `BRAND_BLACK` `#0B0C0E` | red deep `#8A0B0C` | black removed → red deep |
| Hub header | No Hub on main. Nearest signed-in header is cream linen (`GenoDiscoverHeader`, Discover) | `COLORS.cream` `#FAF8F5` | black removed → cream (the signed-in header colour) |
| Genotype letters | `GenotypeBadge` text was ink `#0B0C0E` on mint (`src/components/GenotypeBadge.tsx`) | `COLORS.goldDeep` `#96651F` on cream | black removed → gold deep (the text colour main used for labels and icons) |
| Bottom tab bar background | Light glass `GLASS.tabBarTint` `rgba(255,255,255,0.84)` (`GenoTabBar.tsx`) | same white glass | no |
| Tab bar top edge | none on main | `COLORS.gold` `#C99A4B` hairline | layout only; gold was already the tab indicator colour |
| Tab bar active icon and label | `COLORS.ink` `#0B0C0E` (`GenoTabBar.tsx`, `typography.ts` `navLabelActive`) | `COLORS.goldDeep` `#96651F` | black removed → gold deep |
| Tab bar inactive icon and label | black at 40% `rgba(11,12,14,0.42)` | `COLORS.goldDeep` `#96651F` | black removed → gold deep |
| Tab indicator | `GLASS.tabBarIndicator` gold at 18% | same gold wash, plus a `COLORS.gold` underline | gold, not a new shade |
| Primary buttons | gold gradient `COLORS.gold` `#C99A4B` to `COLORS.goldDeep` `#96651F` | same | no |
| Like | logo red `#C62222` on Discover actions | `COLORS.logoRed` `#C62222` | no |
| Pass | ink text on a light control | `COLORS.goldDeep` `#96651F` via the text token | black removed → gold deep |
| Chips, resting | `COLORS.chip` cream tint `#F0F1F3` | same | no |
| Chips, solid / selected dark | `COLORS.chipSolid` / `COLORS.hero` `#15171A` | gold deep `#96651F` | black removed → gold deep |
| Cards | `COLORS.white` `#FFFFFF` or `COLORS.surface` | same white | no |
| Body and heading text | `COLORS.text` / `COLORS.ink` `#0B0C0E` | `COLORS.goldDeep` `#96651F` | black removed → gold deep |
| Secondary text | black at 62–68% opacity | `COLORS.goldDeep` `#96651F` | black removed → gold deep |
| Education card | No card on main. Nearest card is white | `COLORS.white` `#FFFFFF`, text gold deep | black removed → white card (main’s card colour) |
| Status bar on cream screens | dark content on cream (`StatusBar` on Discover) | dark content on cream | no |
| Status bar on former black chrome | light content on `#0B0C0E` | light content on red deep `#8A0B0C` | black removed → red deep |
| Shadows that were ink | `shadowColor: COLORS.ink` `#0B0C0E` | gold deep `#96651F` (ink token) | black removed → gold deep |
| Glass float shadow | `COLORS.gold` `#C99A4B` (`src/theme/shadows.ts`) | same gold | no |
| Scrims and overlays | `rgba(11,12,14,…)` | `rgba(138,11,12,…)` red deep, same opacities | black removed → red deep tint |
| Onboarding and auth fields | ink chrome `#0B0C0E` with cream type `#FAF8F5` (`GenoPremiumChrome` variant ink) | red deep field `#8A0B0C`, cream type unchanged | black removed → red deep |
| Auth buttons | gold `#C99A4B` to gold deep `#96651F` | same | no |
| Logo mark | ribbon artwork, unchanged file | same artwork | no |

The helix and signature-strand drawings are not rendered. The logo file is unchanged.
