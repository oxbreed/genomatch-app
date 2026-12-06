import Svg, { Circle, Path } from 'react-native-svg';

export type TabIconName = 'hub' | 'discover' | 'matches' | 'chats' | 'you';

type Props = {
  name: TabIconName;
  color: string;
  size?: number;
};

/** Stroke icons for the tab bar. No fills, glows, or emoji. */
export default function TabLineIcon({ name, color, size = 22 }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (name === 'hub') {
    return (
      <Svg {...common}>
        <Path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
      </Svg>
    );
  }
  if (name === 'discover') {
    return (
      <Svg {...common}>
        <Circle cx="11" cy="11" r="6.5" />
        <Path d="m16 16 4 4" />
      </Svg>
    );
  }
  if (name === 'matches') {
    return (
      <Svg {...common}>
        <Path d="M12 19s-7-4.4-7-8.2A3.6 3.6 0 0 1 12 8a3.6 3.6 0 0 1 7 2.8C19 14.6 12 19 12 19Z" />
      </Svg>
    );
  }
  if (name === 'chats') {
    return (
      <Svg {...common}>
        <Path d="M6 17.5 4 20V7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v7A2.5 2.5 0 0 1 17.5 17H8.2L6 17.5Z" />
      </Svg>
    );
  }
  return (
    <Svg {...common}>
      <Circle cx="12" cy="8" r="3.2" />
      <Path d="M5.5 19.2c1.2-3 3.4-4.4 6.5-4.4s5.3 1.4 6.5 4.4" />
    </Svg>
  );
}
