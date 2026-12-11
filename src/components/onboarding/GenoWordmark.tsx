import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import GenoMatchLogoVector from '../GenoMatchLogoVector';
import { COLORS, LOGO_RED, TYPOGRAPHY } from '../../theme';

/** Header lockup — vector mark + wordmark (no raster / ribbonLogo imports) */
export default function GenoWordmark() {
  return (
    <View style={styles.row}>
      <GenoMatchLogoVector size={22} />
      <Text style={styles.word}>
        <Text style={styles.red}>Geno</Text>
        <View>
          <Text style={[styles.face, styles.stroke]}>Match</Text>
          <MaskedView maskElement={<Text style={styles.face}>Match</Text>}>
            <View style={styles.gold}>
              <Text style={[styles.face, styles.spacer]}>Match</Text>
              <LinearGradient
                colors={['rgba(255,255,255,0.85)', 'rgba(255,255,255,0)']}
                style={styles.shine}
              />
            </View>
          </MaskedView>
        </View>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  word: {
    ...TYPOGRAPHY.bodyStrong,
    fontSize: 19,
    letterSpacing: -0.3,
  },
  red: {
    color: LOGO_RED,
  },
  face: {
    ...TYPOGRAPHY.bodyStrong,
    fontSize: 19,
    letterSpacing: -0.3,
  },
  stroke: {
    position: 'absolute',
    color: COLORS.text,
    left: 0.5,
    top: 0.5,
  },
  gold: {
    backgroundColor: COLORS.goldSurface,
  },
  spacer: { opacity: 0 },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%',
  },
});
