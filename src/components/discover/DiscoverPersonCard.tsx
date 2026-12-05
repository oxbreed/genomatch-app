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

/** List row: genotype letters first, then a photo. Not a swipe card. */
export default function DiscoverPersonCard({ profile, onOpen, onLike, onPass, busy }: Props) {
  const photo = getProfilePrimaryPhoto(profile);

  return (
    <Pressable onPress={onOpen} style={styles.card} accessibilityRole="button">
      <View style={styles.lead}>
        <GenotypeBadge genotype={profile.genotype} />
        {profile.genotypeVerified ? <VerifiedBadge label="Genotype declared" /> : null}
      </View>
      {photo ? (
        <Image source={{ uri: photo }} style={styles.photo} accessibilityIgnoresInvertColors />
      ) : (
        <View style={[styles.photo, styles.photoFallback]}>
          <Text style={styles.initial}>{profile.name.slice(0, 1)}</Text>
        </View>
      )}
      <Text style={styles.name}>
        {profile.name}
        {profile.age != null ? `, ${profile.age}` : ''}
      </Text>
      <Text style={styles.meta}>{profile.city}</Text>
      <View style={styles.actions}>
        <Pressable
          onPress={onPass}
          disabled={busy}
          style={styles.pass}
          accessibilityRole="button"
          accessibilityLabel={`Pass on ${profile.name}`}
        >
          <Text style={styles.passText}>Pass</Text>
        </Pressable>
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
    borderRadius: 12,
    padding: SPACING.lg,
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  lead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  photo: {
    width: '100%',
    height: 180,
    borderRadius: 8,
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
  name: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 20,
    letterSpacing: -0.3,
    color: COLORS.ink,
  },
  meta: {
    fontFamily: FONT_FAMILY.gothamBook,
    fontSize: 15,
    color: COLORS.label,
    marginTop: -SPACING.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  pass: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  passText: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 15,
    color: COLORS.ink,
  },
  like: {
    flex: 1,
    minHeight: 44,
    overflow: 'hidden',
  },
  likeFill: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
  },
  likeText: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 15,
    color: COLORS.cream,
  },
});
