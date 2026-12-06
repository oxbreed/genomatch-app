import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import { GENOTYPE_IDS } from '../../lib/genotypePreferences';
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
      {sharedInterests || distanceBand !== 'any' ? (
        <Text style={styles.hint}>Extra filters are on. Open More filters to change them.</Text>
      ) : null}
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
