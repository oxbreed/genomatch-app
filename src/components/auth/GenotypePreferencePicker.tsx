import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import { GENOTYPE_IDS, togglePreferredGenotype } from '../../lib/genotypePreferences';
import type { Genotype } from '../../types/database';

type Props = {
  selected: readonly Genotype[];
  onChange: (next: Genotype[]) => void;
  onGetTested?: () => void;
};

export default function GenotypePreferencePicker({ selected, onChange, onGetTested }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.lead}>Which genotypes would you like to meet?</Text>
      <Text style={styles.note}>
        This is your choice. GenoMatch does not recommend a genotype or tell you who to avoid.
        Leave them all selected to meet any genotype.
      </Text>
      <View style={styles.row}>
        {GENOTYPE_IDS.map((id) => {
          const active = selected.includes(id);
          return (
            <Pressable
              key={id}
              onPress={() => onChange(togglePreferredGenotype(selected, id))}
              style={[styles.chip, active && styles.chipOn]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`Genotype ${id}`}
            >
              <Text style={[styles.chipText, active && styles.chipTextOn]}>{id}</Text>
            </Pressable>
          );
        })}
      </View>
      {onGetTested ? (
        <Pressable onPress={onGetTested} accessibilityRole="link">
          <Text style={styles.link}>Not sure of my genotype? Get tested</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: SPACING.md,
  },
  lead: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.4,
    color: COLORS.ink,
  },
  note: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.label,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    minWidth: 56,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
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
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    letterSpacing: 0.6,
    color: COLORS.ink,
    textAlign: 'center',
  },
  chipTextOn: {
    color: COLORS.cream,
  },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.logoRed,
    textDecorationLine: 'underline',
  },
});
