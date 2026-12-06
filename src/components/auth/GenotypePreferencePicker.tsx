import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GenoMirrorRedFill } from '../../brand/graphics';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import {
  GENOTYPE_IDS,
  togglePreferredGenotype,
  withOpenToAllGenotypes,
} from '../../lib/genotypePreferences';
import type { Genotype } from '../../types/database';

type Props = {
  selected: readonly Genotype[];
  onChange: (next: Genotype[]) => void;
  onGetTested?: () => void;
};

function PreferenceChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const content = (
    <View style={styles.chipInner}>
      {active ? <Ionicons name="checkmark" size={16} color={COLORS.white} /> : null}
      <Text style={active ? styles.chipTextOn : styles.chipText}>{label}</Text>
    </View>
  );

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={styles.hit}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
    >
      {active ? (
        <GenoMirrorRedFill style={styles.chipOn}>{content}</GenoMirrorRedFill>
      ) : (
        <View style={styles.chipOff}>{content}</View>
      )}
    </Pressable>
  );
}

export default function GenotypePreferencePicker({ selected, onChange, onGetTested }: Props) {
  const openToAll = selected.length === GENOTYPE_IDS.length;

  return (
    <View style={styles.wrap}>
      <Text style={styles.lead}>Which genotypes would you like to meet?</Text>
      <Text style={styles.note}>
        This is your choice. GenoMatch does not recommend a genotype or tell you who to avoid.
        Nothing selected, and Open to all genotypes, both meet every letter.
      </Text>
      <View style={styles.row}>
        <PreferenceChip
          label="Open to all genotypes"
          active={openToAll}
          onPress={() => onChange(withOpenToAllGenotypes(selected))}
        />
        {GENOTYPE_IDS.map((id) => (
          <PreferenceChip
            key={id}
            label={id}
            active={selected.includes(id)}
            onPress={() => onChange(togglePreferredGenotype(selected, id))}
          />
        ))}
      </View>
      {onGetTested ? (
        <Pressable onPress={onGetTested} accessibilityRole="link" hitSlop={8}>
          <Text style={styles.link}>Not sure of my genotype? Get tested →</Text>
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
    color: COLORS.text,
  },
  note: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textMuted,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  hit: {
    minHeight: 44,
  },
  chipInner: {
    minHeight: 44,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  chipOn: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  chipOff: {
    minHeight: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.gold,
    backgroundColor: COLORS.white,
  },
  chipText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    letterSpacing: 0.4,
    color: COLORS.text,
    textAlign: 'center',
  },
  chipTextOn: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    letterSpacing: 0.4,
    color: COLORS.white,
    textAlign: 'center',
  },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.logoRed,
  },
});
