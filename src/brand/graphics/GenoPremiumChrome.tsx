import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GenoBondMark } from '../GenoSignaturePattern';
import GenoGlowField from './GenoGlowField';
import GenoSparkCeremony from './GenoSparkCeremony';
import { GENO_VISUAL, type GenoChromeVariant } from './genoVisualTokens';
import { COLORS } from '../../theme';

type Props = {
  variant?: GenoChromeVariant;
  animated?: boolean;
};

/**
 * App-wide premium backdrop — helix field, glow orbs, bond mark, ceremony line.
 * Use behind Matches, Messages, Discover, Profile, Chat.
 */
export default function GenoPremiumChrome({
  variant = 'linen',
  animated = true,
}: Props) {
  const drift = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.8)).current;
  const isInk = variant === 'ink';
  const isDiscover = variant === 'discover';
  const isDarkChrome = isInk || isDiscover;

  useEffect(() => {
    if (!animated) return;
    const driftLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(drift, {
          toValue: 1,
          duration: GENO_VISUAL.motion.driftMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(drift, {
          toValue: 0,
          duration: GENO_VISUAL.motion.driftMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: GENO_VISUAL.motion.pulseMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.72,
          duration: GENO_VISUAL.motion.pulseMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    driftLoop.start();
    pulseLoop.start();
    return () => {
      driftLoop.stop();
      pulseLoop.stop();
    };
  }, [animated, drift, pulse]);

  const translateY = drift.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16],
  });

  const washColors =
    variant === 'mint'
      ? GENO_VISUAL.chrome.washMint
      : isDarkChrome
        ? GENO_VISUAL.chrome.washDiscover
        : GENO_VISUAL.chrome.washLinen;

  return (
    <View
      style={[styles.wrap, { backgroundColor: isDarkChrome ? COLORS.ink : COLORS.linen }]}
      pointerEvents="none"
    >
      <LinearGradient colors={washColors} style={StyleSheet.absoluteFill} />
      <GenoGlowField variant={isDarkChrome ? 'ink' : 'linen'} />

      <Animated.View style={[styles.bondMark, { opacity: pulse }]}>
        <GenoBondMark
          size={isDiscover ? GENO_VISUAL.sizes.bondMarkSm : GENO_VISUAL.sizes.bondMarkMd}
          opacity={isDarkChrome ? 0.18 : 0.12}
        />
      </Animated.View>

      <GenoSparkCeremony variant={isDarkChrome ? 'ink' : 'linen'} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  helixTop: {
    position: 'absolute',
    top: 40,
    right: -56,
  },
  helixBottom: {
    position: 'absolute',
    bottom: 100,
    left: -48,
    transform: [{ rotate: '180deg' }],
  },
  helixLeft: {
    position: 'absolute',
    top: -8,
    left: -64,
  },
  helixRight: {
    position: 'absolute',
    top: 24,
    right: -72,
    transform: [{ rotate: '180deg' }],
  },
  bondMark: {
    position: 'absolute',
    bottom: '26%',
    right: 20,
  },
});
