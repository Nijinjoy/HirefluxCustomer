import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'bell'
  | 'sliders'
  | 'star'
  | 'eye'
  | 'calendar'
  | 'check'
  | 'pin'
  | 'grid'
  | 'bookmark'
  | 'bookmarkFilled'
  | 'chat';

type Props = {
  name: IconName;
  color: string;
  size?: number;
  strokeWidth?: number;
};

export function Icon({ name, color, size = 20, strokeWidth = 2 }: Props) {
  const stroke = {
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'bell' && (
        <Path
          {...stroke}
          d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"
        />
      )}
      {name === 'sliders' && (
        <>
          <Path {...stroke} d="M4 7h10M18 7h2M4 17h2M10 17h10" />
          <Circle {...stroke} cx={16} cy={7} r={2} />
          <Circle {...stroke} cx={8} cy={17} r={2} />
        </>
      )}
      {name === 'star' && (
        <Path
          fill={color}
          d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"
        />
      )}
      {name === 'eye' && (
        <>
          <Path
            {...stroke}
            d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"
          />
          <Circle {...stroke} cx={12} cy={12} r={3} />
        </>
      )}
      {name === 'calendar' && (
        <>
          <Rect {...stroke} x={3.5} y={5} width={17} height={15.5} rx={3} />
          <Path {...stroke} d="M3.5 10h17M8 3v4M16 3v4" />
        </>
      )}
      {name === 'check' && <Path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />}
      {name === 'pin' && (
        <>
          <Path
            {...stroke}
            d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"
          />
          <Circle {...stroke} cx={12} cy={9.5} r={2.5} />
        </>
      )}
      {name === 'grid' && (
        <>
          <Rect fill={color} x={3} y={3} width={8} height={8} rx={2} />
          <Rect
            fill={color}
            x={13}
            y={3}
            width={8}
            height={8}
            rx={2}
            opacity={0.6}
          />
          <Rect
            fill={color}
            x={3}
            y={13}
            width={8}
            height={8}
            rx={2}
            opacity={0.6}
          />
          <Rect fill={color} x={13} y={13} width={8} height={8} rx={2} />
        </>
      )}
      {name === 'bookmark' && (
        <Path
          {...stroke}
          d="M6.5 3.5h11a1 1 0 0 1 1 1V21L12 16.5 5.5 21V4.5a1 1 0 0 1 1-1z"
        />
      )}
      {name === 'bookmarkFilled' && (
        <Path
          {...stroke}
          fill={color}
          d="M6.5 3.5h11a1 1 0 0 1 1 1V21L12 16.5 5.5 21V4.5a1 1 0 0 1 1-1z"
        />
      )}
      {name === 'chat' && (
        <>
          <Path
            {...stroke}
            d="M20.5 12a8 8 0 0 1-11.6 7.1L3.5 20.5l1.4-4.9A8 8 0 1 1 20.5 12z"
          />
          <Path {...stroke} d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
        </>
      )}
    </Svg>
  );
}
