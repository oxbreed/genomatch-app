import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { COLORS, FONT_FAMILY, SPLASH_BLACK } from '../../theme';

const FADE_MS = 400;
const LOGO_SIZE = 200;

type Props = {
  ready: boolean;
  onLayout: () => void;
  onFinished: () => void;
};

/** Black field matching the native splash, then one fade into the next screen. */
export default function GenoSplashScreen({ ready, onLayout, onFinished }: Props) {
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const finished = useRef(false);

  useEffect(() => {
    if (!ready || finished.current) return;
    finished.current = true;
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.06,
        duration: FADE_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(({ finished: done }) => {
      if (done) onFinished();
    });
  }, [onFinished, opacity, ready, scale]);

  return (
    <Animated.View onLayout={onLayout} pointerEvents="none" style={[styles.root, { opacity }]}>
      <StatusBar style="light" />
      <Animated.View style={[styles.mark, { transform: [{ scale }] }]}>
        <Image
          source={require('../../../assets/splash-icon.png')}
          style={styles.logo}
          contentFit="contain"
          transition={0}
          accessibilityLabel="GenoMatch"
        />
        <Text style={styles.word}>GenoMatch</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    backgroundColor: SPLASH_BLACK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: { alignItems: 'center' },
  logo: { width: LOGO_SIZE, height: LOGO_SIZE },
  word: {
    marginTop: 8,
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 22,
    color: COLORS.cream,
  },
});
