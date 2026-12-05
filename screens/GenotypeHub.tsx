import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import GenoMatchLogo from '../src/components/GenoMatchLogo';
import { GENOTYPE_EDUCATION_CARDS } from '../src/content/genotypeEducation';
import { fetchGenotypeHubStats } from '../src/lib/hubStats';
import { GENOTYPE_IDS, preferredGenotypesForEditor } from '../src/lib/genotypePreferences';
import PaleGoldSurface from '../src/components/PaleGoldSurface';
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

  const chosen = new Set(preferredGenotypesForEditor(preferences));
  const countLine =
    matchCount != null
      ? `${matchCount} people nearby`
      : countError || (loading ? 'Counting people nearby' : 'People nearby');

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.brandRow}>
          <GenoMatchLogo size={36} />
          <Text style={styles.wordmark}>Genotype Hub</Text>
        </View>

        <PaleGoldSurface style={styles.genoCard}>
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
        </PaleGoldSurface>

        <Text style={styles.section}>You'd like to meet</Text>
        <View style={styles.chips}>
          {GENOTYPE_IDS.map((id) => {
            const on = chosen.has(id);
            return (
              <View key={id} style={[styles.chip, on ? styles.chipOn : styles.chipOff]}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{on ? `✓ ${id}` : id}</Text>
              </View>
            );
          })}
        </View>

        <Pressable onPress={onFindPeople} style={styles.primary} accessibilityRole="button">
          <LinearGradient
            colors={[COLORS.glossyRedHot, COLORS.logoRed, COLORS.logoRed]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryFill}
          >
            <Text style={styles.primaryText}>Find people who fit your preferences</Text>
            <Text style={styles.primarySub}>{countLine}</Text>
          </LinearGradient>
        </Pressable>

        <Text style={styles.section}>Learn</Text>
        <View style={styles.learnCard}>
          {GENOTYPE_EDUCATION_CARDS.slice(0, 3).map((card, index) => (
            <Pressable
              key={card.id}
              onPress={() => setEducationId(card.id)}
              style={styles.learnLine}
              accessibilityRole="button"
            >
              <PaleGoldSurface style={styles.numWell}>
                <Text style={styles.learnNum}>{index + 1}</Text>
              </PaleGoldSurface>
              <Text style={styles.teaserTitle}>{card.title}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={() => setEducationId('what')} style={styles.editHit} accessibilityRole="button">
          <Text style={styles.link}>All education →</Text>
        </Pressable>
        <Pressable onPress={() => setShowCentres(true)} style={styles.editHit} accessibilityRole="button">
          <Text style={styles.link}>Find a testing centre →</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  scroll: { paddingHorizontal: SPACING.xl, paddingTop: 56, paddingBottom: 140, gap: SPACING.lg },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  wordmark: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 28,
    color: COLORS.text,
  },
  genoCard: {
    borderRadius: 22,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  letterPlate: {
    width: 108,
    height: 120,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genotypeLetters: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 48,
    lineHeight: 54,
    color: COLORS.logoRed,
  },
  letterCopy: { flex: 1, gap: 4 },
  cardLabel: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 19,
    color: COLORS.text,
  },
  declared: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.text,
  },
  editBtn: {
    marginTop: 8,
    alignSelf: 'flex-start',
    minHeight: 44,
    minWidth: 72,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.text,
  },
  section: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 18,
    color: COLORS.text,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    minHeight: 44,
    minWidth: 52,
    paddingHorizontal: 14,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: COLORS.logoRed },
  chipOff: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    color: COLORS.text,
  },
  chipTextOn: { color: COLORS.white },
  primary: { borderRadius: 18, overflow: 'hidden' },
  primaryFill: {
    minHeight: 72,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
  },
  primaryText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 18,
    lineHeight: 24,
    color: COLORS.white,
  },
  primarySub: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 14,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 2,
  },
  learnCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  learnLine: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  numWell: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnNum: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 19,
    lineHeight: 22,
    color: COLORS.text,
  },
  teaserTitle: {
    flex: 1,
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.text,
  },
  editHit: { minHeight: 44, justifyContent: 'center' },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 16,
    color: COLORS.logoRed,
  },
});
