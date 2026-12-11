import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Dimensions,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import {
  DISCOVERY_CARD_FOOTER_BOTTOM,
  DISCOVERY_CARD_HINT_BOTTOM,
  DISCOVERY_CARD_RADIUS,
  getDiscoveryCardHeight,
} from '../../components/navigation/tabBarLayout';
import GenotypeBadge from '../GenotypeBadge';
import LocationLine from '../LocationLine';
import PresenceBadge from '../PresenceBadge';
import { COLORS, getInitials } from '../../data/mockData';
import { FONT_FAMILY, SHADOWS } from '../../theme';
import type { DiscoveryProfile, Genotype } from '../../types/database';
import DiscoverMatchPill from './DiscoverMatchPill';
import { DISCOVER_GLASS_ICON, discoverGlassType } from './discoverGlassType';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
export const DISCOVER_CARD_HEIGHT = getDiscoveryCardHeight(SCREEN_HEIGHT);

function getCompatDotColor(percent: number): string {
  if (percent >= 80) return COLORS.gold;
  if (percent >= 60) return COLORS.metallicSilver;
  return COLORS.linen;
}

type Props = {
  profile: DiscoveryProfile;
  swipeIndex?: number;
  totalProfiles?: number;
  viewerGenotype?: Genotype | null;
  hideGenotype?: boolean;
  progressFillWidth?: Animated.AnimatedInterpolation<string | number>;
  height?: number;
  onExpand?: () => void;
  onReport?: () => void;
};

/** Full-bleed bond card — seamless photo, no frame seam */
export default function DiscoverSwipeCard({
  profile,
  swipeIndex,
  totalProfiles,
  hideGenotype = false,
  progressFillWidth,
  height = DISCOVER_CARD_HEIGHT,
  onExpand,
  onReport,
}: Props) {
  const gallery = useMemo(() => {
    if (profile.photos.length > 0) return profile.photos;
    if (profile.avatarUrl) return [profile.avatarUrl];
    return [];
  }, [profile.photos, profile.avatarUrl]);

  const [photoIndex, setPhotoIndex] = useState(0);
  const hasMultiple = gallery.length > 1;
  const currentUri = gallery[photoIndex] ?? gallery[0];

  useEffect(() => {
    setPhotoIndex(0);
  }, [profile.id]);

  const progressRatio =
    swipeIndex != null && totalProfiles != null && totalProfiles > 0
      ? Math.min(1, Math.max(0, swipeIndex / totalProfiles))
      : 0;

  return (
    <View style={[styles.cardShell, { height }]}>
      {totalProfiles != null && totalProfiles > 0 && swipeIndex != null ? (
        <View style={styles.swipeProgressTrack} pointerEvents="none">
          <Animated.View
            style={[
              styles.swipeProgressFill,
              progressFillWidth
                ? { width: progressFillWidth }
                : { width: `${progressRatio * 100}%` },
            ]}
          />
        </View>
      ) : null}

      {currentUri ? (
        <ImageBackground
          source={{ uri: currentUri }}
          style={styles.cardMedia}
          imageStyle={styles.cardMediaImage}
          resizeMode="cover"
        />
      ) : (
        <LinearGradient
          colors={[COLORS.ink, COLORS.hero]}
          style={[styles.cardMedia, styles.cardNoPhoto]}
        >
          <View style={styles.noPhotoCircle}>
            <Text style={styles.noPhotoInitials}>{getInitials(profile.name)}</Text>
          </View>
          <Text style={styles.noPhotoCaption}>No photo yet</Text>
        </LinearGradient>
      )}

      <LinearGradient
        colors={['rgba(255, 255, 255, 0.14)', 'transparent', 'transparent']}
        locations={[0, 0.25, 1]}
        style={styles.cardGloss}
        pointerEvents="none"
      />

      <LinearGradient
        colors={['rgba(138, 11, 12, 0.22)', 'transparent']}
        style={styles.cardTopShade}
        pointerEvents="none"
      />

      <LinearGradient
        colors={['transparent', 'rgba(138, 11, 12, 0.5)', 'rgba(138, 11, 12, 0.88)']}
        locations={[0, 0.45, 1]}
        style={styles.cardBottomShade}
        pointerEvents="none"
      />

      <Pressable
        style={styles.cardInfoFooter}
        onPress={onExpand}
        disabled={!onExpand}
        accessibilityLabel="View full profile"
      >
        <View style={styles.nameBadgeRow}>
          <Text style={styles.cardName} numberOfLines={1}>
            {profile.name}
            {profile.age != null ? `, ${profile.age}` : ''}
          </Text>
          <View style={styles.nameBadgeCluster}>
            {!hideGenotype ? <GenotypeBadge genotype={profile.genotype} /> : null}
            {profile.genotypeVerified ? (
              <Ionicons
                name="shield-checkmark"
                size={17}
                color={COLORS.verified}
                accessibilityLabel="Genotype self-verified"
              />
            ) : null}
          </View>
        </View>

        <LocationLine city={profile.city} distanceBand={profile.distanceBand} dark />

        {(profile.presenceState !== 'offline' || profile.isNewMember) ? (
          <View style={styles.presenceRow}>
            <PresenceBadge
              presenceState={profile.presenceState}
              isNewMember={profile.isNewMember}
              dark
            />
          </View>
        ) : null}

        <View style={styles.compatRow}>
          <View
            style={[
              styles.compatDot,
              { backgroundColor: getCompatDotColor(profile.lifestyleMatch) },
            ]}
          />
          <Text style={styles.compatText} numberOfLines={1}>
            Lifestyle {profile.lifestyleMatch}% match
          </Text>
        </View>
      </Pressable>

      {onExpand ? (
        <Pressable
          style={styles.expandHintWrap}
          onPress={onExpand}
          accessibilityLabel="Swipe up for more profile details"
          hitSlop={10}
        >
          <Ionicons name="chevron-up" size={12} color={DISCOVER_GLASS_ICON} />
          <Text style={discoverGlassType.hint}>Swipe up for more</Text>
        </Pressable>
      ) : null}

      {onReport ? (
        <Pressable
          style={({ pressed }) => [styles.reportBtn, pressed && styles.reportBtnPressed]}
          onPress={onReport}
          accessibilityRole="button"
          accessibilityLabel={`Report or block ${profile.name}`}
          hitSlop={8}
        >
          <Ionicons name="flag-outline" size={18} color={COLORS.linen} />
        </Pressable>
      ) : null}

      {hasMultiple ? (
        <>
          <View style={[styles.photoBars, onReport && styles.photoBarsWithReport]} pointerEvents="none">
            {gallery.map((_, i) => (
              <View
                key={i}
                style={[styles.photoBar, i === photoIndex && styles.photoBarActive]}
              />
            ))}
          </View>
          <Pressable
            style={styles.photoTapLeft}
            onPress={() => setPhotoIndex((i) => (i <= 0 ? gallery.length - 1 : i - 1))}
            accessibilityLabel="Previous photo"
          />
          <Pressable
            style={styles.photoTapRight}
            onPress={() => setPhotoIndex((i) => (i >= gallery.length - 1 ? 0 : i + 1))}
            accessibilityLabel="Next photo"
          />
        </>
      ) : null}

      <DiscoverMatchPill percent={profile.lifestyleMatch} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardShell: {
    width: '100%',
    borderRadius: DISCOVERY_CARD_RADIUS,
    overflow: 'hidden',
    backgroundColor: COLORS.ink,
    ...SHADOWS.glassElevated,
    shadowColor: COLORS.hero,
    shadowOpacity: 0.16,
  },
  swipeProgressTrack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.12)',
    zIndex: 7,
    overflow: 'hidden',
  },
  swipeProgressFill: {
    height: 2,
    backgroundColor: COLORS.gold,
  },
  cardMedia: {
    ...StyleSheet.absoluteFill,
  },
  cardMediaImage: {
    borderRadius: DISCOVERY_CARD_RADIUS,
  },
  cardNoPhoto: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  noPhotoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(250, 248, 245, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(201, 154, 75, 0.35)',
  },
  noPhotoInitials: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 44,
    color: COLORS.linen,
    letterSpacing: 2,
  },
  noPhotoCaption: {
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 13,
    color: COLORS.metallicSilver,
  },
  cardGloss: {
    ...StyleSheet.absoluteFill,
    zIndex: 3,
  },
  cardTopShade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '20%',
    zIndex: 2,
  },
  cardBottomShade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '40%',
    zIndex: 2,
  },
  cardInfoFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: DISCOVERY_CARD_FOOTER_BOTTOM,
    paddingHorizontal: 18,
    zIndex: 6,
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap',
    gap: 8,
    marginBottom: 6,
  },
  nameBadgeCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  cardName: {
    fontFamily: FONT_FAMILY.gothamBold,
    fontSize: 25,
    color: COLORS.linen,
    letterSpacing: -0.4,
    flexShrink: 1,
    minWidth: 0,
    textShadowColor: 'rgba(138, 11, 12, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  compatRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 4,
  },
  presenceRow: {
    marginTop: 8,
  },
  compatDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginTop: 5,
  },
  compatText: {
    flex: 1,
    fontFamily: FONT_FAMILY.gothamMedium,
    fontSize: 12,
    lineHeight: 17,
    color: 'rgba(250, 248, 245, 0.9)',
  },
  expandHintWrap: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: DISCOVERY_CARD_HINT_BOTTOM,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    zIndex: 14,
  },
  reportBtn: {
    position: 'absolute',
    top: 18,
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(138, 11, 12, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  reportBtnPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.96 }],
  },
  photoBars: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    gap: 4,
    zIndex: 8,
  },
  photoBarsWithReport: {
    right: 68,
  },
  photoBar: {
    flex: 1,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  photoBarActive: {
    backgroundColor: COLORS.linen,
  },
  photoTapLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 100,
    width: '34%',
    zIndex: 5,
  },
  photoTapRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 100,
    width: '34%',
    zIndex: 5,
  },
});
