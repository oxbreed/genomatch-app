import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import GenoMatchLogo from '../src/components/GenoMatchLogo';
import VerifiedBadge from '../src/components/VerifiedBadge';
import { GENOTYPE_EDUCATION_CARDS } from '../src/content/genotypeEducation';
import { fetchGenotypeHubStats } from '../src/lib/hubStats';
import { formatPreferredGenotypes } from '../src/lib/genotypePreferences';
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
      <View style={styles.header}>
        <GenoMatchLogo size={36} />
        <Text style={styles.wordmark}>GenoMatch</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.kicker}>Genotype hub</Text>
        <Text style={styles.title}>Meet people who share your genotype preferences</Text>

        <View style={styles.genotypeCard}>
          <Text style={styles.cardLabelOnDark}>Your genotype</Text>
          {genotype ? (
            <Text style={styles.genotypeLetters}>{genotype}</Text>
          ) : (
            <Text style={styles.bodyOnDark}>Not entered yet</Text>
          )}
          {declared ? <VerifiedBadge label="Genotype declared" /> : null}
          <Text style={styles.cardLabel}>Who you would like to meet</Text>
          <Text style={styles.body}>{formatPreferredGenotypes(preferences)}</Text>
          <Pressable onPress={onEditPreferences} accessibilityRole="button">
            <Text style={styles.link}>Edit preferences</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>People matching your preferences nearby</Text>
          {loading ? <ActivityIndicator color={COLORS.ink} /> : null}
          {matchCount != null ? <Text style={styles.count}>{matchCount}</Text> : null}
          {countError ? <Text style={styles.body}>{countError}</Text> : null}
          <Text style={styles.fine}>
            This is the same list Discover opens with. It counts people who fit the preferences you
            both chose.
          </Text>
        </View>

        <Pressable onPress={onFindPeople} style={styles.primary} accessibilityRole="button">
          <Text style={styles.primaryText}>Find people who fit your preferences</Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Genotype status</Text>
          {declared ? (
            <VerifiedBadge label="Genotype declared" />
          ) : (
            <Text style={styles.body}>
              Genotype declared is a self-attestation, not a laboratory check. You can add it from
              Profile.
            </Text>
          )}
        </View>

        <Text style={styles.section}>Learn</Text>
        {GENOTYPE_EDUCATION_CARDS.slice(0, 3).map((card) => (
          <Pressable key={card.id} onPress={() => setEducationId(card.id)} style={styles.teaser}>
            <Text style={styles.teaserTitle}>{card.title}</Text>
            <Text style={styles.body} numberOfLines={2}>
              {card.body}
            </Text>
          </Pressable>
        ))}
        <Pressable onPress={() => setEducationId('what')} accessibilityRole="button">
          <Text style={styles.link}>Know your genotype</Text>
        </Pressable>
        <Pressable onPress={() => setShowCentres(true)} accessibilityRole="button">
          <Text style={styles.link}>Find a testing centre</Text>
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
    color: COLORS.goldDeep,
  },
  kicker: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: COLORS.goldDeep,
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
  genotypeLetters: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 64,
    lineHeight: 72,
    color: COLORS.goldDeep,
    letterSpacing: -1,
  },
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
    color: COLORS.goldDeep,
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
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 40,
    letterSpacing: -1,
    color: COLORS.ink,
  },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 16,
    color: COLORS.logoRed,
    textDecorationLine: 'underline',
  },
  primary: {
    backgroundColor: COLORS.logoRed,
    borderRadius: 10,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  primaryText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 17,
    color: COLORS.cream,
  },
  section: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 20,
    color: COLORS.ink,
    marginTop: SPACING.sm,
  },
  teaser: {
    gap: SPACING.xs,
    paddingBottom: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  teaserTitle: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.ink,
  },
});
