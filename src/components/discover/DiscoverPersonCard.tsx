import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GenotypeBadge from '../GenotypeBadge';
import VerifiedBadge from '../VerifiedBadge';
import { getProfilePrimaryPhoto } from '../../lib/profilePhotos';
import { FONT_FAMILY, COLORS, SPACING } from '../../theme';
import type { DiscoveryProfile } from '../../types/database';

type Props = {
  profile: DiscoveryProfile;
  onOpen: () => void;
  onLike: () => void;
  onPass: () => void;
  busy?: boolean;
};

/** Photo card. Pass stays on the profile sheet so the action is still reachable. */
export default function DiscoverPersonCard({ profile, onOpen, onLike, onPass, busy }: Props) {
  const photo = getProfilePrimaryPhoto(profile);
  void onPass;

  return (
    <Pressable onPress={onOpen} style={styles.card} accessibilityRole="button">
      <View style={styles.photoWrap}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} accessibilityIgnoresInvertColors />
        ) : (
          <View style={[styles.photo, styles.photoFallback]}>
            <Text style={styles.initial}>{profile.name.slice(0, 1)}</Text>
          </View>
        )}
        <View style={styles.badge}>
          <GenotypeBadge genotype={profile.genotype} />
          {profile.genotypeVerified ? <VerifiedBadge label="Genotype declared" /> : null}
        </View>
      </View>
      <View style={styles.footer}>
        <View style={styles.copy}>
          <Text style={styles.name}>
            {profile.name}
            {profile.age != null ? ` ${profile.age}` : ''}
          </Text>
          <Text style={styles.meta}>{profile.city}</Text>
        </View>
        <Pressable
          onPress={onLike}
          disabled={busy}
          style={styles.like}
          accessibilityRole="button"
          accessibilityLabel={`Like ${profile.name}`}
        >
          <LinearGradient
            colors={[COLORS.glossyRedHot, COLORS.logoRed]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.likeFill}
          >
            <Text style={styles.likeText}>Like</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: SPACING.md,
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  photoWrap: { position: 'relative' },
  photo: {
    width: '100%',
    height: 280,
    borderRadius: 14,
    backgroundColor: COLORS.mint,
  },
  photoFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 40,
    color: COLORS.ink,
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    maxWidth: '88%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.xs,
    paddingBottom: SPACING.xs,
  },
  copy: { flex: 1, gap: 2 },
  name: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 22,
    letterSpacing: -0.3,
    color: COLORS.text,
  },
  meta: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 15,
    color: COLORS.textMuted,
  },
  like: {
    minWidth: 96,
    borderRadius: 24,
    overflow: 'hidden',
  },
  likeFill: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  likeText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    color: COLORS.cream,
  },
});
