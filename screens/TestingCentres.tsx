import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { fetchTestingCentres } from '../src/lib/fetchTestingCentres';
import {
  centreMatchesQuery,
  formatLastChecked,
  sortCentresByCity,
  type TestingCentre,
} from '../src/lib/testingCentres';
import { getCurrentProfile } from '../src/lib/profiles';
import { FONT_FAMILY, COLORS, SPACING } from '../src/theme';

const REPORT_URL =
  'mailto:hello@genomatch.app?subject=Testing%20centre%20correction';

type Props = {
  onBack: () => void;
};

export default function TestingCentres({ onBack }: Props) {
  const [rows, setRows] = useState<TestingCentre[]>([]);
  const [city, setCity] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [centres, profile] = await Promise.all([
          fetchTestingCentres(),
          getCurrentProfile().catch(() => null),
        ]);
        if (cancelled) return;
        setRows(centres);
        setCity(profile?.city ?? null);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not load testing centres.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(
    () => sortCentresByCity(rows.filter((row) => centreMatchesQuery(row, query)), city),
    [rows, query, city]
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back to Hub" style={styles.back}>
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
          <Text style={styles.backLabel}>Back to Hub</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Find a testing centre in Nigeria or the UK</Text>
        <Text style={styles.intro}>
          A short list of centres whose official pages we checked. Call them before you visit.
          Educational information, not medical advice. Ask your GP or a hospital haematology unit if you want a test.
        </Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search by city or name"
          placeholderTextColor={COLORS.textSubtle}
          style={styles.search}
          accessibilityLabel="Search testing centres"
        />
        {loading ? <ActivityIndicator color={COLORS.ink} /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!loading && !error && visible.length === 0 ? (
          <Text style={styles.empty}>
            Not listed? Ask your GP or a haematology unit.
          </Text>
        ) : null}
        {visible.map((centre) => (
          <View key={centre.id} style={styles.card}>
            <View style={styles.pin} accessibilityElementsHidden>
              <View style={styles.pinDot} />
            </View>
            <Text style={styles.name}>{centre.name}</Text>
            <Text style={styles.meta}>
              {centre.city}
              {centre.country ? ` · ${centre.country}` : ''}
            </Text>
            {centre.address ? <Text style={styles.body}>{centre.address}</Text> : null}
            {centre.phone ? <Text style={styles.body}>{centre.phone}</Text> : null}
            <Text style={styles.checked}>{formatLastChecked(centre.last_verified_at)}</Text>
            {centre.website ? (
              <Pressable onPress={() => void Linking.openURL(centre.website!)} accessibilityRole="link">
                <Text style={styles.link}>Official page →</Text>
              </Pressable>
            ) : null}
            <Pressable onPress={() => void Linking.openURL(centre.source_url)} accessibilityRole="link">
              <Text style={styles.link}>Source →</Text>
            </Pressable>
          </View>
        ))}
        <Pressable onPress={() => void Linking.openURL(REPORT_URL)} accessibilityRole="link">
          <Text style={styles.report}>Report an error →</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cream },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.lg,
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
  scroll: { padding: SPACING.xl, gap: SPACING.lg, paddingBottom: SPACING.xxxl },
  title: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.7,
    color: COLORS.ink,
  },
  intro: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.label,
  },
  search: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    color: COLORS.ink,
  },
  empty: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.ink,
  },
  error: { fontFamily: FONT_FAMILY.gothamBook, color: COLORS.logoRed, fontSize: 15 },
  pin: {
    width: 28,
    height: 36,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  pinDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.logoRed,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  name: { fontFamily: FONT_FAMILY.gothamBold, fontSize: 18, color: COLORS.ink },
  meta: { fontFamily: FONT_FAMILY.gothamMedium, fontSize: 14, color: COLORS.label },
  body: { fontFamily: FONT_FAMILY.gothamBook, fontSize: 15, lineHeight: 22, color: COLORS.ink },
  checked: { fontFamily: FONT_FAMILY.gothamMedium, fontSize: 13, color: COLORS.label, marginTop: SPACING.sm },
  link: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.logoRed,
    marginTop: SPACING.xs,
  },
  report: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.logoRed,
  },
});
