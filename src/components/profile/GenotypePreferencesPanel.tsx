import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import GenotypePreferencePicker from '../auth/GenotypePreferencePicker';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import { fetchPreferredGenotypes, savePreferredGenotypes } from '../../lib/profiles';
import { preferredGenotypesForEditor } from '../../lib/genotypePreferences';
import type { Genotype } from '../../types/database';

type Props = {
  onGetTested: () => void;
};

export default function GenotypePreferencesPanel({ onGetTested }: Props) {
  const [selected, setSelected] = useState<Genotype[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    void fetchPreferredGenotypes().then((result) => {
      if (!result.available) {
        setHidden(true);
        return;
      }
      setSelected(preferredGenotypesForEditor(result.value));
    });
  }, []);

  if (hidden) return null;

  return (
    <>
      <GenotypePreferencePicker selected={selected} onChange={setSelected} onGetTested={onGetTested} />
      <Pressable
        style={styles.save}
        disabled={saving || selected.length === 0}
        onPress={() => {
          setSaving(true);
          setMessage('');
          void savePreferredGenotypes(selected)
            .then((saved) => {
              if (!saved) {
                setHidden(true);
                return;
              }
              setMessage('Saved. Discover uses this on the server.');
            })
            .catch((err: unknown) => setMessage(err instanceof Error ? err.message : 'Could not save'))
            .finally(() => setSaving(false));
        }}
        accessibilityRole="button"
      >
        {saving ? <ActivityIndicator color={COLORS.cream} /> : <Text style={styles.saveText}>Save preferences</Text>}
      </Pressable>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
  save: {
    minHeight: 44,
    borderRadius: 8,
    backgroundColor: COLORS.logoRed,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.md,
  },
  saveText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 16,
    color: COLORS.cream,
  },
  message: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 15,
    color: COLORS.ink,
    marginTop: SPACING.sm,
  },
});
