import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import GenoMatchLogoVector from '../GenoMatchLogoVector';
import { COLORS, FONT_FAMILY, LOGO_RED } from '../../theme';

/** 'Geno' in logo red, 'Match' in flat gold with a white shine and slate edge. One line. */
export function GenoMatchName({ size = 19 }: { size?: number }) {
  const lineHeight = size + 4;
  const face = {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: size,
    lineHeight,
    letterSpacing: -0.3,
    includeFontPadding: false as const,
  };

  return (
    <View style={styles.line}>
      <Text style={[face, styles.red]} numberOfLines={1}>
        Geno
      </Text>
      <View style={{ height: lineHeight }}>
        <Text style={[face, styles.stroke]} numberOfLines={1}>
          Match
        </Text>
        <MaskedView
          style={{ height: lineHeight }}
          maskElement={
            <Text style={face} numberOfLines={1}>
              Match
            </Text>
          }
        >
          <View style={{ height: lineHeight, backgroundColor: COLORS.goldSurface }}>
            <Text style={[face, styles.spacer]} numberOfLines={1}>
              Match
            </Text>
            <LinearGradient
              colors={['rgba(255,255,255,0.85)', 'rgba(255,255,255,0)']}
              style={styles.shine}
            />
            <View style={styles.rim} />
          </View>
        </MaskedView>
      </View>
    </View>
  );
}

/** Header lockup — vector mark + wordmark (no raster / ribbonLogo imports) */
export default function GenoWordmark() {
  return (
    <View style={styles.row}>
      <GenoMatchLogoVector size={22} />
      <GenoMatchName />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    gap: 8,
  },
  line: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    flexShrink: 1,
  },
  red: {
    color: LOGO_RED,
  },
  stroke: {
    position: 'absolute',
    left: 0.5,
    top: 0.5,
    color: COLORS.text,
  },
  spacer: { opacity: 0 },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%',
  },
  rim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
});
