import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StatusBar } from 'expo-status-bar';
import GenoMatchLogo from '../src/components/GenoMatchLogo';
import PaleGoldSurface from '../src/components/PaleGoldSurface';
import { GenoMirrorRedFill } from '../src/brand/graphics';
import { COLORS, FONT_FAMILY } from '../src/theme';

type IonName = ComponentProps<typeof Ionicons>['name'];

const SLIDES: { icon: IonName; title: string; body: string }[] = [
  {
    icon: 'git-network-outline',
    title: 'Find compatible matches',
    body: 'Share your genotype so you can find compatible matches. GenoMatch does not provide medical advice; talk to a qualified health professional.',
  },
  {
    icon: 'heart-outline',
    title: 'Emotionally Intelligent Profiles',
    body: 'Every profile blends emotional style, communication rhythm, and long-term intent.',
  },
  {
    icon: 'sparkles-outline',
    title: 'Premium Journey to Forever',
    body: 'Guided prompts and shared milestones help you build chemistry with clarity.',
  },
];

export default function Onboarding({ onFinish }: { onFinish: () => void }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.logoWrap}>
        <GenoMatchLogo size={72} />
      </View>
      <PaleGoldSurface style={styles.iconCard}>
        <Ionicons name={slide.icon} size={36} color={COLORS.logoRed} />
      </PaleGoldSurface>
      <Text style={styles.title}>{slide.title}</Text>
      <Text style={styles.body}>{slide.body}</Text>
      <Pressable
        style={styles.cta}
        onPress={() => (isLast ? onFinish() : setIndex((i) => i + 1))}
      >
        <GenoMirrorRedFill style={styles.ctaFill}>
          <Text style={styles.ctaText}>{isLast ? 'Get Started' : 'Continue'}</Text>
        </GenoMirrorRedFill>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  logoWrap: {
    alignSelf: 'center',
    marginBottom: 32,
  },
  iconCard: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 32,
    color: COLORS.text,
    letterSpacing: -0.6,
    marginBottom: 12,
  },
  body: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.textMuted,
    marginBottom: 32,
  },
  cta: {
    marginTop: 'auto',
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
  },
  ctaFill: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 17,
    color: COLORS.white,
  },
});
