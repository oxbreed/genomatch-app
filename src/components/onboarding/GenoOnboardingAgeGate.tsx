import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { COLORS, LOGO_GOLD, LOGO_RED, TYPOGRAPHY } from '../../theme';

type Props = {
  confirmed: boolean;
  onToggle: () => void;
  showHelper?: boolean;
};

export default function GenoOnboardingAgeGate({ confirmed, onToggle, showHelper }: Props) {
  const onPress = () => {
    void Haptics.selectionAsync();
    onToggle();
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={onPress}
        style={[styles.row, confirmed && styles.rowOn]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: confirmed }}
      >
        <View style={[styles.box, confirmed && styles.boxOn]}>
          {confirmed ? <Ionicons name="checkmark" size={11} color={COLORS.white} /> : null}
        </View>
        <Text style={styles.label}>I confirm I am 18 or older</Text>
      </Pressable>
      {showHelper && !confirmed ? (
        <Text style={styles.helper}>Please confirm to continue.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(201, 154, 75, 0.45)',
    backgroundColor: COLORS.white,
  },
  rowOn: {
    borderColor: 'rgba(201, 154, 75, 0.35)',
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: 'rgba(201, 154, 75, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: {
    borderColor: LOGO_GOLD,
    backgroundColor: LOGO_RED,
  },
  label: {
    ...TYPOGRAPHY.bodyStrong,
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  helper: {
    ...TYPOGRAPHY.helper,
    textAlign: 'center',
    color: LOGO_RED,
    fontSize: 12,
  },
});
