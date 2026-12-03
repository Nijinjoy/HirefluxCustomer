import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type TabIconName = 'home' | 'post' | 'bookings' | 'messages' | 'profile';

type Props = {
  name: TabIconName;
  color: string;
  size?: number;
};

export function TabIcon({ name, color, size = 24 }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'home' && (
        <Path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
      )}
      {name === 'post' && (
        <>
          <Path d="M13 3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5" />
          <Path d="M8 16h3" />
          <Path d="M18.5 3.5a2.1 2.1 0 0 1 3 3L14 14l-4 1 1-4z" />
        </>
      )}
      {name === 'bookings' && (
        <>
          <Rect x={3} y={5} width={18} height={16} rx={3} />
          <Path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4" />
        </>
      )}
      {name === 'messages' && (
        <>
          <Path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3.5 21l1.4-4.8A8.5 8.5 0 1 1 21 12z" />
          <Path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
        </>
      )}
      {name === 'profile' && (
        <>
          <Circle cx={12} cy={8} r={4} />
          <Path d="M4 21a8 8 0 0 1 16 0" />
        </>
      )}
    </Svg>
  );
}
