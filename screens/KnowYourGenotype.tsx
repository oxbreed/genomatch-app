import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import {
  EDUCATION_FOOTER,
  GENOTYPE_EDUCATION_CARDS,
  type EducationCard,
} from '../src/content/genotypeEducation';
import { FONT_FAMILY, COLORS, SPACING } from '../src/theme';

type Props = {
  onBack: () => void;
  initialCardId?: string;
};

export default function KnowYourGenotype({ onBack, initialCardId }: Props) {
  const cards = initialCardId
    ? [
        ...GENOTYPE_EDUCATION_CARDS.filter((card) => card.id === initialCardId),
        ...GENOTYPE_EDUCATION_CARDS.filter((card) => card.id !== initialCardId),
      ]
    : GENOTYPE_EDUCATION_CARDS;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back to Hub" style={styles.back}>
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
          <Text style={styles.backLabel}>Back to Hub</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.kicker}>Know your genotype</Text>
        <Text style={styles.title}>
          Plain-language <Text style={styles.titleEm}>education</Text>, with sources
        </Text>
        <Text style={styles.intro}>
          These notes are general and cite a public health source. They are not about your result,
          and they are not a reason to avoid anyone.
        </Text>
        {cards.map((card) => (
          <EducationBlock key={card.id} card={card} lead={card.id === 'what'} />
        ))}
        <Text style={styles.footer}>{EDUCATION_FOOTER}</Text>
      </ScrollView>
    </View>
  );
}

function EducationBlock({ card, lead }: { card: EducationCard; lead?: boolean }) {
  return (
    <View style={[styles.card, lead && styles.leadCard]}>
      <Text style={[styles.cardTitle, lead && styles.leadTitle]}>{card.title}</Text>
      <Text style={[styles.body, lead && styles.leadBody]}>{card.body}</Text>
      <Pressable
        onPress={() => void Linking.openURL(card.sourceUrl)}
        accessibilityRole="link"
        accessibilityLabel={card.sourceLabel}
      >
        <Text style={[styles.source, lead && styles.leadSource]}>{card.sourceLabel} →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  back: {
    minHeight: 44,
    minWidth: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  backLabel: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.text,
  },
  kicker: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  scroll: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
    gap: SPACING.lg,
  },
  titleEm: {
    fontFamily: FONT_FAMILY.serifItalic,
    color: COLORS.logoRed,
  },
  title: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.8,
    color: COLORS.ink,
  },
  intro: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.label,
  },
  leadCard: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.gold,
    borderWidth: 1,
  },
  leadTitle: { color: COLORS.text },
  leadBody: { color: COLORS.text },
  leadSource: { color: COLORS.logoRed },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 18,
    lineHeight: 24,
    color: COLORS.ink,
  },
  body: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.ink,
  },
  source: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.logoRed,
  },
  footer: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.label,
    marginTop: SPACING.sm,
  },
});
