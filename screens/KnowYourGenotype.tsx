import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import {
  EDUCATION_FOOTER,
  GENOTYPE_EDUCATION_CARDS,
} from '../src/content/genotypeEducation';
import PaleGoldSurface from '../src/components/PaleGoldSurface';
import { FONT_FAMILY, COLORS, SPACING } from '../src/theme';

type Props = {
  onBack: () => void;
  initialCardId?: string;
};

export default function KnowYourGenotype({ onBack, initialCardId }: Props) {
  const [openId, setOpenId] = useState(initialCardId ?? GENOTYPE_EDUCATION_CARDS[0]?.id ?? 'what');
  const open = GENOTYPE_EDUCATION_CARDS.find((card) => card.id === openId) ?? GENOTYPE_EDUCATION_CARDS[0];
  const rows = GENOTYPE_EDUCATION_CARDS.filter((card) => card.id !== open.id);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back to Hub" style={styles.back}>
          <Ionicons name="chevron-back" size={22} color={COLORS.logoRed} />
          <Text style={styles.backLabel}>Back to Hub</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Know your genotype</Text>
        <View style={styles.article}>
          <Text style={styles.articleTitle}>{open.title}</Text>
          <Text style={styles.body}>{open.body}</Text>
          <Pressable
            onPress={() => void Linking.openURL(open.sourceUrl)}
            accessibilityRole="link"
            accessibilityLabel={open.sourceLabel}
          >
            <Text style={styles.source}>{open.sourceLabel} →</Text>
          </Pressable>
        </View>
        {rows.map((card) => {
          const index = GENOTYPE_EDUCATION_CARDS.findIndex((item) => item.id === card.id) + 1;
          return (
            <Pressable
              key={card.id}
              onPress={() => setOpenId(card.id)}
              style={styles.row}
              accessibilityRole="button"
            >
              <PaleGoldSurface style={styles.numWell}>
                <Text style={styles.num}>{index}</Text>
              </PaleGoldSurface>
              <Text style={styles.rowTitle}>{card.title}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
            </Pressable>
          );
        })}
        <Text style={styles.footer}>{EDUCATION_FOOTER}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  back: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    alignSelf: 'flex-start',
  },
  backLabel: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.logoRed,
  },
  scroll: { padding: SPACING.xl, gap: SPACING.md, paddingBottom: 140 },
  title: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  article: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(201, 154, 75, 0.45)',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  articleTitle: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 22,
    color: COLORS.text,
  },
  body: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  source: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    color: COLORS.logoRed,
    marginTop: SPACING.sm,
  },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  numWell: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  num: {
    fontFamily: FONT_FAMILY.serif,
    fontSize: 19,
    lineHeight: 22,
    color: COLORS.text,
  },
  rowTitle: {
    flex: 1,
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.text,
  },
  footer: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 14,
    color: COLORS.text,
    marginTop: SPACING.sm,
  },
});
