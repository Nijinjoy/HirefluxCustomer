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
  | 'chat'
  | 'user'
  | 'home'
  | 'help'
  | 'settings'
  | 'chevronRight'
  | 'logout'
  | 'plus'
  | 'trash'
  | 'phone'
  | 'mail'
  | 'shield'
  | 'document'
  | 'camera';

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
      {name === 'user' && (
        <>
          <Circle {...stroke} cx={12} cy={8} r={4} />
          <Path {...stroke} d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
        </>
      )}
      {name === 'home' && (
        <Path
          {...stroke}
          d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-4.5v-6h-6v6H4.5a1 1 0 0 1-1-1z"
        />
      )}
      {name === 'help' && (
        <>
          <Circle {...stroke} cx={12} cy={12} r={9} />
          <Path
            {...stroke}
            d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5h.01"
          />
        </>
      )}
      {name === 'settings' && (
        <>
          <Circle {...stroke} cx={12} cy={12} r={3} />
          <Path
            {...stroke}
            d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
          />
        </>
      )}
      {name === 'chevronRight' && (
        <Path {...stroke} d="m9 5.5 6.5 6.5L9 18.5" />
      )}
      {name === 'logout' && (
        <Path
          {...stroke}
          d="M9.5 20.5h-4a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1h4M16 16.5l4.5-4.5L16 7.5M20.5 12H9.5"
        />
      )}
      {name === 'plus' && <Path {...stroke} d="M12 5v14M5 12h14" />}
      {name === 'trash' && (
        <Path
          {...stroke}
          d="M4 6.5h16M9.5 6.5V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6 6.5l1 13a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5l1-13"
        />
      )}
      {name === 'phone' && (
        <Path
          {...stroke}
          d="M21.5 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.5A2 2 0 0 1 3.9 2h2.6a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.6 9.6a15.7 15.7 0 0 0 5.9 5.9l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
        />
      )}
      {name === 'mail' && (
        <>
          <Rect {...stroke} x={3} y={5} width={18} height={14} rx={3} />
          <Path {...stroke} d="m3.5 7 8.5 6 8.5-6" />
        </>
      )}
      {name === 'shield' && (
        <Path
          {...stroke}
          d="M12 21s7.5-3.5 7.5-9.5V5.5L12 3 4.5 5.5v6C4.5 17.5 12 21 12 21z"
        />
      )}
      {name === 'document' && (
        <Path
          {...stroke}
          d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5zM14 3v4.5h4.5M9 13h6M9 16.5h6"
        />
      )}
      {name === 'camera' && (
        <>
          <Path
            {...stroke}
            d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2.5h6L16.5 7h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"
          />
          <Circle {...stroke} cx={12} cy={12.5} r={3.25} />
        </>
      )}
    </Svg>
  );
}
