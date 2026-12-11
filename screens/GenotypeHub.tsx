import { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import GenoMatchLogo from '../src/components/GenoMatchLogo';
import { GenoMatchName } from '../src/components/onboarding/GenoWordmark';
import { GenoCardFrame, GenoLogoCeremony, GenoPremiumChrome } from '../src/brand/graphics';
import { GENOTYPE_EDUCATION_CARDS } from '../src/content/genotypeEducation';
import { fetchGenotypeHubStats } from '../src/lib/hubStats';
import { GENOTYPE_IDS, preferredGenotypesForEditor } from '../src/lib/genotypePreferences';
import { fetchPreferredGenotypes, getCurrentProfile } from '../src/lib/profiles';
import { tabSceneBottomPadding } from '../src/components/navigation/tabBarLayout';
import { FONT_FAMILY, COLORS, SPACING } from '../src/theme';
import type { Genotype } from '../src/types/database';
import KnowYourGenotype from './KnowYourGenotype';
import TestingCentres from './TestingCentres';

const WHO_SICKLE_CELL_URL = 'https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease';

type Props = {
  isActive?: boolean;
  onFindPeople: () => void;
  onEditPreferences: () => void;
};

export default function GenotypeHub({ isActive = true, onFindPeople, onEditPreferences }: Props) {
  const insets = useSafeAreaInsets();
  const [genotype, setGenotype] = useState<Genotype | null>(null);
  const [preferences, setPreferences] = useState<string[] | null>(null);
  const [declared, setDeclared] = useState(false);
  const [matchCount, setMatchCount] = useState<number | null>(null);
  const [educationId, setEducationId] = useState<string | null>(null);
  const [showCentres, setShowCentres] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isActive) return;
    let cancelled = false;
    void (async () => {
      setLoading(true);
      try {
        const profile = await getCurrentProfile();
        if (cancelled) return;
        setGenotype(profile?.genotype ?? null);
        setDeclared(profile?.genotype_verified === true);
        const prefs = await fetchPreferredGenotypes();
        if (!cancelled) setPreferences(prefs.available ? prefs.value : null);
      } catch {
        if (!cancelled) setGenotype(null);
      }
      try {
        const stats = await fetchGenotypeHubStats();
        if (!cancelled) {
          setMatchCount(stats?.matchCount ?? null);
        }
      } catch {
        if (!cancelled) setMatchCount(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isActive]);

  if (educationId) {
    return <KnowYourGenotype initialCardId={educationId} onBack={() => setEducationId(null)} />;
  }
  if (showCentres) {
    return <TestingCentres onBack={() => setShowCentres(false)} />;
  }

  const chosen = new Set(preferredGenotypesForEditor(preferences));
  const countLine = matchCount != null ? `${matchCount} people nearby` : '';

  return (
    <View style={styles.root}>
      <GenoPremiumChrome variant="linen" />
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: tabSceneBottomPadding(insets.bottom) },
        ]}
      >
        <View style={styles.brandBlock}>
          <View style={styles.brandRow}>
            <GenoMatchLogo size={36} />
            <View style={styles.nameSlot}>
              <GenoMatchName size={28} />
            </View>
          </View>
          <LinearGradient
            colors={['transparent', COLORS.gold, 'rgba(198, 34, 34, 0.4)', 'transparent']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.rule}
            pointerEvents="none"
          />
        </View>

        <View style={styles.genoCard}>
          <View style={styles.letterPlate}>
            <Text style={styles.genotypeLetters}>{genotype ?? '—'}</Text>
          </View>
          <View style={styles.letterCopy}>
            <Text style={styles.cardLabel}>Your genotype</Text>
            <Text style={styles.declared}>{declared ? 'Genotype declared' : 'Not declared yet'}</Text>
            <Pressable onPress={onEditPreferences} style={styles.editBtn} accessibilityRole="button">
              <Text style={styles.editText}>Edit</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.section}>You'd like to meet</Text>
        <View style={styles.chips}>
          {GENOTYPE_IDS.map((id) => {
            const on = chosen.has(id);
            return (
              <View key={id} style={[styles.chip, on ? styles.chipOn : styles.chipOff]}>
                {on ? <Ionicons name="checkmark" size={14} color={COLORS.white} /> : null}
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{id}</Text>
              </View>
            );
          })}
        </View>

        {loading && matchCount == null ? (
          <View style={styles.loadingMark}>
            <GenoLogoCeremony variant="compact" tone="dark" />
          </View>
        ) : null}

        <Pressable onPress={onFindPeople} style={styles.primary} accessibilityRole="button">
          <LinearGradient
            colors={[COLORS.glossyRedHot, COLORS.logoRed, COLORS.logoRed]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryFill}
          >
            <Text style={styles.primaryText}>Find people who fit your preferences</Text>
            {countLine ? <Text style={styles.primarySub}>{countLine}</Text> : null}
          </LinearGradient>
        </Pressable>

        <Text style={styles.section}>Learn</Text>
        <View style={styles.learnList}>
          {GENOTYPE_EDUCATION_CARDS.slice(0, 3).map((card, index) => (
            <GenoCardFrame key={card.id} showWatermark={false} style={styles.learnFrame}>
              <Pressable
                onPress={() => setEducationId(card.id)}
                style={styles.learnLine}
                accessibilityRole="button"
              >
                <View style={styles.numWell}>
                  <Text style={styles.learnNum}>{index + 1}</Text>
                </View>
                <Text style={styles.teaserTitle}>{card.title}</Text>
                <Ionicons name="chevron-forward" size={17} color={COLORS.textMuted} />
              </Pressable>
            </GenoCardFrame>
          ))}
        </View>
        <Pressable onPress={() => setEducationId('what')} style={styles.editHit} accessibilityRole="button">
          <Text style={styles.link}>All education →</Text>
        </Pressable>
        <Pressable onPress={() => setShowCentres(true)} style={styles.editHit} accessibilityRole="button">
          <Text style={styles.link}>Find a testing centre →</Text>
        </Pressable>
        <Text style={styles.sourceLine}>
          Health information summarised from the World Health Organization and the NHS. GenoMatch is not
          affiliated with or endorsed by WHO or the NHS.
        </Text>
        <Pressable
          onPress={() => void Linking.openURL(WHO_SICKLE_CELL_URL)}
          style={styles.editHit}
          accessibilityRole="link"
          accessibilityLabel="Learn more: WHO fact sheet on sickle-cell disease"
        >
          <Text style={styles.link}>Learn more: WHO fact sheet on sickle-cell disease</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  scroll: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 56,
    gap: SPACING.lg,
  },
  brandBlock: { gap: 0 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  nameSlot: { flex: 1, minWidth: 0 },
  rule: {
    marginTop: 14,
    height: 1,
    borderRadius: 1,
  },
  genoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.gold,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  letterPlate: {
    width: 108,
    height: 120,
    borderRadius: 14,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genotypeLetters: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 48,
    lineHeight: 54,
    color: COLORS.logoRed,
  },
  letterCopy: { flex: 1, flexShrink: 1, minWidth: 0, gap: 4 },
  cardLabel: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  declared: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 17,
    lineHeight: 22,
    color: COLORS.text,
  },
  editBtn: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.gold,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 14,
    color: COLORS.logoRed,
  },
  section: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
  },
  chipOn: {
    backgroundColor: COLORS.logoRed,
    borderColor: COLORS.logoRed,
  },
  chipOff: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.metallicSilver,
  },
  chipText: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 13,
    color: COLORS.ink,
  },
  chipTextOn: { color: COLORS.white },
  loadingMark: { alignItems: 'center' },
  primary: { borderRadius: 24, overflow: 'hidden' },
  primaryFill: {
    minHeight: 52,
    paddingVertical: 12,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
  },
  primaryText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    lineHeight: 22,
    flexShrink: 1,
    color: COLORS.white,
  },
  primarySub: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 14,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 2,
  },
  learnList: { gap: 10 },
  learnFrame: { marginHorizontal: 0, marginBottom: 0 },
  learnLine: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  numWell: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnNum: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    lineHeight: 18,
    color: COLORS.text,
  },
  teaserTitle: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  editHit: { minHeight: 44, justifyContent: 'center' },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    lineHeight: 22,
    flexShrink: 1,
    color: COLORS.logoRed,
  },
  sourceLine: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.label,
  },
});
