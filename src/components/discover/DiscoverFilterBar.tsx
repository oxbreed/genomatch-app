import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import { GENOTYPE_IDS } from '../../lib/genotypePreferences';
import { DISTANCE_BAND_FILTER_OPTIONS } from '../../lib/distanceBands';
import type { DistanceBand, Genotype } from '../../types/database';

type Props = {
  genotypes: readonly Genotype[];
  onToggleGenotype: (id: Genotype) => void;
  sharedInterests: boolean;
  onToggleSharedInterests: () => void;
  distanceBand: 'any' | DistanceBand;
  onDistance: (band: 'any' | DistanceBand) => void;
};

export default function DiscoverFilterBar({
  genotypes,
  onToggleGenotype,
  sharedInterests,
  onToggleSharedInterests,
  distanceBand,
  onDistance,
}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Genotype — your choice, free</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {GENOTYPE_IDS.map((id) => {
          const on = genotypes.includes(id);
          return (
            <Pressable
              key={id}
              onPress={() => onToggleGenotype(id)}
              style={[styles.chip, on && styles.chipOn]}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{id}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Text style={styles.hint}>
        No chip means the preferences you saved. Selecting letters narrows this list. GenoMatch does
        not recommend a genotype.
      </Text>
      <View style={styles.rowWrap}>
        <Pressable
          onPress={onToggleSharedInterests}
          style={[styles.chip, sharedInterests && styles.chipOn]}
          accessibilityRole="button"
          accessibilityState={{ selected: sharedInterests }}
        >
          <Text style={[styles.chipText, sharedInterests && styles.chipTextOn]}>Shared interests</Text>
        </Pressable>
        <Pressable
          onPress={() => onDistance('any')}
          style={[styles.chip, distanceBand === 'any' && styles.chipOn]}
        >
          <Text style={[styles.chipText, distanceBand === 'any' && styles.chipTextOn]}>Any distance</Text>
        </Pressable>
        {DISTANCE_BAND_FILTER_OPTIONS.map((option) => {
          const on = distanceBand === option.id;
          return (
            <Pressable key={option.id} onPress={() => onDistance(option.id)} style={[styles.chip, on && styles.chipOn]}>
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  label: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: COLORS.label,
  },
  hint: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.label,
  },
  row: {
    gap: SPACING.sm,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  chipOn: {
    backgroundColor: COLORS.blackSoft,
    borderColor: COLORS.blackSoft,
  },
  chipText: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 13,
    color: COLORS.ink,
  },
  chipTextOn: {
    color: COLORS.cream,
  },
});
