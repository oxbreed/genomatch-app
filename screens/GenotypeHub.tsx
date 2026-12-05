import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import GenoMatchLogo from '../src/components/GenoMatchLogo';
import VerifiedBadge from '../src/components/VerifiedBadge';
import { GENOTYPE_EDUCATION_CARDS } from '../src/content/genotypeEducation';
import { fetchGenotypeHubStats } from '../src/lib/hubStats';
import { preferredGenotypesForEditor } from '../src/lib/genotypePreferences';
import { getCurrentProfile } from '../src/lib/profiles';
import { FONT_FAMILY, COLORS, SPACING } from '../src/theme';
import type { Genotype } from '../src/types/database';
import KnowYourGenotype from './KnowYourGenotype';
import TestingCentres from './TestingCentres';

type Props = {
  isActive?: boolean;
  onFindPeople: () => void;
  onEditPreferences: () => void;
};

export default function GenotypeHub({ isActive = true, onFindPeople, onEditPreferences }: Props) {
  const [genotype, setGenotype] = useState<Genotype | null>(null);
  const [preferences, setPreferences] = useState<string[] | null>(null);
  const [declared, setDeclared] = useState(false);
  const [matchCount, setMatchCount] = useState<number | null>(null);
  const [countError, setCountError] = useState('');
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
        setPreferences(profile?.preferred_genotypes ?? null);
        setDeclared(profile?.genotype_verified === true);
      } catch {
        if (!cancelled) setGenotype(null);
      }
      try {
        const stats = await fetchGenotypeHubStats();
        if (!cancelled) {
          setMatchCount(stats.matchCount);
          setCountError('');
        }
      } catch {
        if (!cancelled) {
          setMatchCount(null);
          setCountError('The preference count is unavailable until the database update is applied.');
        }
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

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.brandRow}>
          <GenoMatchLogo size={36} />
          <Text style={styles.wordmark}>GenoMatch</Text>
        </View>
        <Text style={styles.display}>Know yours.</Text>
        <Text style={styles.displayEm}>Choose yours.</Text>
        <View style={styles.letterRow}>
          <Text style={styles.genotypeLetters}>{genotype ?? '—'}</Text>
          <View style={styles.letterCopy}>
            <Text style={styles.cardLabel}>Your genotype</Text>
            <Text style={styles.body}>
              {declared ? 'Genotype declared' : 'Not declared yet'}
            </Text>
            <Text style={styles.fine}>by you, edit anytime</Text>
          </View>
        </View>
        <View style={styles.prefHead}>
          <Text style={styles.cardLabel}>You'd like to meet</Text>
          <Pressable onPress={onEditPreferences} style={styles.editHit} accessibilityRole="button">
            <Text style={styles.link}>Edit →</Text>
          </Pressable>
        </View>
        <View style={styles.chips}>
          {preferredGenotypesForEditor(preferences).map((id) => (
            <View key={id} style={styles.chip}>
              <Text style={styles.chipText}>{id}</Text>
            </View>
          ))}
        </View>

        <View style={styles.countRow}>
          {loading ? <ActivityIndicator color={COLORS.text} /> : null}
          {matchCount != null ? <Text style={styles.count}>{matchCount}</Text> : null}
          <Text style={styles.body}>people match your preferences nearby</Text>
        </View>
        {countError ? <Text style={styles.fine}>{countError}</Text> : null}

        <Pressable onPress={onFindPeople} style={styles.primary} accessibilityRole="button">
          <LinearGradient
            colors={[COLORS.glossyRedHot, COLORS.logoRed, COLORS.logoRed]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryFill}
          >
            <Text style={styles.primaryText}>Find people who fit your preferences</Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.statusRule}>
          {declared ? <VerifiedBadge label="Genotype declared" /> : null}
          <Text style={styles.body}>
            {declared
              ? 'Self-declared. GenoMatch does not check lab results.'
              : 'Genotype declared is a self-attestation, not a laboratory check.'}
          </Text>
        </View>

        <View style={styles.prefHead}>
          <Text style={styles.cardLabel}>Learn · 3 of {GENOTYPE_EDUCATION_CARDS.length}</Text>
          <Pressable onPress={() => setEducationId('what')} style={styles.editHit} accessibilityRole="button">
            <Text style={styles.link}>All education →</Text>
          </Pressable>
        </View>
        <View style={styles.learnRow}>
          <Pressable onPress={() => setEducationId('what')} style={styles.learnTile} accessibilityRole="button">
            <Text style={[styles.learnNum, styles.learnNumOnTile]}>01</Text>
            <Text style={styles.learnTileTitle}>What a genotype is</Text>
          </Pressable>
          <View style={styles.learnList}>
            <Pressable onPress={() => setEducationId('testing')} style={styles.learnLine} accessibilityRole="button">
              <Text style={styles.learnNum}>02</Text>
              <Text style={styles.teaserTitle}>How testing works</Text>
            </Pressable>
            <Pressable onPress={() => setEducationId('myths')} style={styles.learnLine} accessibilityRole="button">
              <Text style={styles.learnNum}>03</Text>
              <Text style={styles.teaserTitle}>Myths, in plain terms</Text>
            </Pressable>
          </View>
        </View>
        <Pressable onPress={() => setShowCentres(true)} style={styles.editHit} accessibilityRole="button">
          <Text style={styles.link}>Find a testing centre →</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  header: {
    paddingTop: 54,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.cream,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  scroll: { paddingHorizontal: SPACING.xl, paddingTop: SPACING.xl, paddingBottom: 140, gap: SPACING.lg },
  wordmark: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 18,
    letterSpacing: -0.3,
    color: COLORS.text,
  },
  kicker: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: COLORS.text,
  },
  title: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1,
    color: COLORS.ink,
  },
  genotypeCard: {
    backgroundColor: COLORS.cream,
    borderRadius: 16,
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  display: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 40,
    lineHeight: 46,
    color: COLORS.text,
  },
  displayEm: {
    fontFamily: FONT_FAMILY.serifItalic,
    fontSize: 40,
    lineHeight: 46,
    color: COLORS.logoRed,
    marginTop: -8,
  },
  letterRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg },
  letterCopy: { flex: 1, gap: 2 },
  genotypeLetters: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 72,
    lineHeight: 78,
    color: COLORS.glossyRedDeep,
    letterSpacing: -1,
  },
  prefHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  editHit: { minHeight: 44, justifyContent: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.goldDeep,
    borderWidth: 1,
    borderColor: COLORS.goldDeep,
  },
  chipText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    color: COLORS.cream,
  },
  countRow: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACING.md },
  cardLabelOnDark: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  bodyOnDark: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  cardLabel: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  body: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.ink,
  },
  fine: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.label,
  },
  count: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 64,
    lineHeight: 68,
    color: COLORS.text,
  },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 16,
    color: COLORS.logoRed,
  },
  primary: {
    minHeight: 44,
    overflow: 'hidden',
  },
  primaryFill: {
    minHeight: 44,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
  },
  primaryText: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 22,
    lineHeight: 28,
    color: COLORS.cream,
  },
  primaryEm: {
    fontFamily: FONT_FAMILY.serifItalic,
    color: COLORS.cream,
  },
  statusRule: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  learnRow: { flexDirection: 'row', gap: SPACING.md },
  learnTile: {
    flex: 1,
    minHeight: 120,
    backgroundColor: COLORS.goldDeep,
    padding: SPACING.lg,
    justifyContent: 'space-between',
  },
  learnTileTitle: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.cream,
  },
  learnNum: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 22,
    color: COLORS.text,
  },
  learnNumOnTile: {
    color: COLORS.cream,
  },
  learnList: { flex: 1, justifyContent: 'space-between' },
  learnLine: { minHeight: 44, justifyContent: 'center', gap: 2 },
  section: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 20,
    color: COLORS.ink,
    marginTop: SPACING.sm,
  },
  teaser: {
    gap: SPACING.xs,
    paddingBottom: SPACING.sm,
  },
  teaserTitle: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.ink,
  },
});
