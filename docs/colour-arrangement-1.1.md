# Colour arrangement: main at 8fc88ec compared with this branch

Black and near-black are removed. Every other colour stays in the place `main` used it. A changed row is only “black removed →” a lighter brand colour `main` already used for that kind of element.

| Surface / component | Original on main `8fc88ec` | New on this branch | Changed? |
| --- | --- | --- | --- |
| App background token | `COLORS.background` = `BRAND_BLACK` `#0B0C0E` (`src/theme/colors.ts`) | `COLORS.background` = red deep `#C62222` | black removed → red deep (dark fill) |
| Signed-in screen paper | `COLORS.cream` / `COLORS.linen` `#FAF8F5` (`screens/MainTabs.tsx`, Discover) | same cream `#FAF8F5` | no |
| Splash | `COLORS.splash` = `BRAND_BLACK` `#0B0C0E` | red deep `#C62222` | black removed → red deep |
| Hub header | No Hub on main. Nearest signed-in header is cream linen (`GenoDiscoverHeader`, Discover) | `COLORS.cream` `#FAF8F5` | black removed → cream (the signed-in header colour) |
| Genotype letters | `GenotypeBadge` text was ink `#0B0C0E` on mint (`src/components/GenotypeBadge.tsx`) | `COLORS.glossyRedDeep` `#C62222` on cream | V3: black removed → red deep, not gold deep |
| Bottom tab bar background | Light glass `GLASS.tabBarTint` `rgba(255,255,255,0.84)` (`GenoTabBar.tsx`) | same white glass | no |
| Tab bar top edge | none on main | `COLORS.gold` `#C99A4B` hairline | layout only; gold was already the tab indicator colour |
| Tab bar active icon and label | `COLORS.ink` `#0B0C0E` (`GenoTabBar.tsx`, `typography.ts` `navLabelActive`) | `COLORS.logoRed` `#C62222` with a red underline | V3: black removed → logo red, not gold deep |
| Tab bar inactive icon and label | black at 40% `rgba(11,12,14,0.42)` | `COLORS.goldDeep` `#C62222` | black removed → gold deep |
| Tab indicator | `GLASS.tabBarIndicator` gold at 18% | `COLORS.logoRed` `#C62222` underline | V3 uses logo red, not the gold wash |
| Primary buttons | gold gradient `COLORS.gold` `#C99A4B` to `COLORS.goldDeep` `#C62222` | Hub CTA is a flat `COLORS.goldDeep` `#C62222` fill with a cream label. Other gold gradients stay. | V3 Hub CTA only |
| Like | logo red `#C62222` on Discover actions | `COLORS.goldDeep` `#C62222` fill, cream `#FAF8F5` label | V3: gold deep fill so the cream label clears contrast |
| Pass | ink text on a light control | `COLORS.goldDeep` `#C62222` via the text token | black removed → gold deep |
| Chips, resting | `COLORS.chip` cream tint `#F0F1F3` | same | no |
| Chips, solid / selected dark | `COLORS.chipSolid` / `COLORS.hero` `#15171A` | gold deep `#C62222` | black removed → gold deep |
| Cards | `COLORS.white` `#FFFFFF` or `COLORS.surface` | same white | no |
| Body and heading text | `COLORS.text` / `COLORS.ink` `#0B0C0E` | `COLORS.goldDeep` `#C62222` | black removed → gold deep |
| Secondary text | black at 62–68% opacity | `COLORS.goldDeep` `#C62222` | black removed → gold deep |
| Education card | No card on main. Nearest card is white | `COLORS.white` `#FFFFFF` with a `COLORS.gold` `#C99A4B` hairline | V3 adds the gold hairline on the white card |
| Status bar on cream screens | dark content on cream (`StatusBar` on Discover) | dark content on cream | no |
| Status bar on former black chrome | light content on `#0B0C0E` | light content on red deep `#C62222` | black removed → red deep |
| Shadows that were ink | `shadowColor: COLORS.ink` `#0B0C0E` | gold deep `#C62222` (ink token) | black removed → gold deep |
| Glass float shadow | `COLORS.gold` `#C99A4B` (`src/theme/shadows.ts`) | same gold | no |
| Scrims and overlays | `rgba(11,12,14,…)` | `rgba(138,11,12,…)` red deep, same opacities | black removed → red deep tint |
| Onboarding and auth fields | ink chrome `#0B0C0E` with cream type `#FAF8F5` (`GenoPremiumChrome` variant ink) | red deep field `#C62222`, cream type unchanged | black removed → red deep |
| Auth buttons | gold `#C99A4B` to gold deep `#C62222` | same | no |
| Logo mark | ribbon artwork, unchanged file | same artwork | no |

## Later corrections

The former gold-deep and red-deep hexes are not used. Text is slate `#4A505A` (`COLORS.text`) and muted slate `#6B717C` (`COLORS.textMuted`). Logo red `#C62222` is for buttons, selected chips and accents, with `#E85050` as the light stop of those mirrored gradients. Gold `#C99A4B` and gold bright `#F3DC95` stay decorative: the tab pill is gold bright, and the tab bar keeps the original glass sheen. The helix strand stays off. The logo artwork is unchanged.

The mirror treatment from main is still the glass tab bar (`GenoGlassSurface` with sheen), `GenoMirrorRed` chrome streaks, `GenoGlowField` and `GenoSparkCeremony` in `GenoPremiumChrome`, and the three-stop `LinearGradient` on primary buttons. Those gradients no longer end on brown; the deep stop is logo red.
