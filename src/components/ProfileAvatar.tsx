import { DimensionValue, Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, getInitials } from '../data/mockData';

// Brand-safe gradient pairs — no purple, no off-brand colors
const BRAND_GRADIENTS: [string, string][] = [
  [COLORS.blackSoft, COLORS.brandBlack],
  [COLORS.brandBlack, COLORS.blackSoft],
  [COLORS.hero, COLORS.brandBlack],
  [COLORS.blackSoft, COLORS.hero],
];

function getBrandGradient(name: string): [string, string] {
  const index = name.charCodeAt(0) % BRAND_GRADIENTS.length;
  return BRAND_GRADIENTS[index];
}

type ProfileAvatarProps = {
  name: string;
  gradient: [string, string];
  size?: number;
  avatarUrl?: string | null;
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  initialsPosition?: 'top' | 'center';
  initialsOpacity?: number;
  noPhotoBackground?: string;
  noPhotoInitialColor?: string;
};

export default function ProfileAvatar({
  name,
  size = 56,
  avatarUrl,
  width,
  height,
  borderRadius,
  initialsPosition = 'center',
  initialsOpacity = 1,
  noPhotoBackground,
  noPhotoInitialColor,
}: ProfileAvatarProps) {
  // Always use brand gradient — ignore whatever mockData passes
  const gradient = getBrandGradient(name);

  const isCover = height != null;
  const outerWidth = isCover ? (width ?? size) : size;
  const outerHeight = isCover ? height : size;
  const outerRadius = isCover ? (borderRadius ?? 0) : size / 2;
  const innerSize = size - 6;
  const isTopInitials = isCover && initialsPosition === 'top';
  const fontSize = isCover
    ? isTopInitials
      ? outerHeight * 0.34
      : outerHeight * 0.28
    : size * 0.36;
  const hasPhoto = Boolean(avatarUrl?.trim());
  const initials = getInitials(name);
  const fallbackBg = noPhotoBackground ?? COLORS.blackSoft;
  const fallbackInnerBg = noPhotoBackground ?? COLORS.blackSoft;
  const initialColor = noPhotoInitialColor ?? COLORS.white;

  const initialsNode = (
    <Text
      style={[
        styles.initials,
        { fontSize, color: initialColor, opacity: initialsOpacity },
        isTopInitials && styles.initialsTop,
      ]}
    >
      {initials}
    </Text>
  );

  return (
    <View
      style={[
        styles.outer,
        {
          width: outerWidth,
          height: outerHeight,
          borderRadius: outerRadius,
          backgroundColor: hasPhoto ? COLORS.white : fallbackBg,
          borderWidth: hasPhoto && !isCover ? 2 : 0,
          borderColor: 'rgba(184, 188, 196, 0.5)',
        },
      ]}
    >
      {hasPhoto ? (
        <Image
          source={{ uri: avatarUrl! }}
          style={
            isCover
              ? { width: '100%', height: '100%', borderRadius: outerRadius }
              : { width: size - 4, height: size - 4, borderRadius: (size - 4) / 2 }
          }
          resizeMode="cover"
        />
      ) : isCover ? (
        <View
          style={[
            styles.coverFallback,
            StyleSheet.absoluteFill,
            { borderRadius: outerRadius, backgroundColor: fallbackInnerBg },
          ]}
        >
          {!isTopInitials ? initialsNode : null}
        </View>
      ) : (
        <View
          style={[
            styles.inner,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
              backgroundColor: fallbackInnerBg,
            },
          ]}
        >
          {initialsNode}
        </View>
      )}
      {isTopInitials ? (
        <View style={styles.coverInitialsTop} pointerEvents="none">
          {initialsNode}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverInitialsTop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    paddingTop: 18,
    zIndex: 1,
  },
  initialsTop: {
    letterSpacing: 2,
  },
  initials: {
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});