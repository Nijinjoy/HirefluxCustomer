export const colors = {
  primary: '#1E6BFF',
  primaryLight: '#4A90FF',
  primaryDark: '#1453D6',

  skyLight: '#D8EEFF',
  sky: '#B5DDFF',

  navy: '#011A58',
  navyLight: '#0B2C7E',
  navyDark: '#010C33',

  emerald: '#25C27D',
  emeraldMid: '#139A5E',
  emeraldDeep: '#0D5C3A',
  emeraldDark: '#03261A',

  teal: '#1CB5B0',
  tealMid: '#0E8783',
  tealDeep: '#06514F',
  tealSoft: '#E3F6F5',

  accent: '#FF6A2B',

  background: '#F3F5FC',
  backgroundTint: '#E4EAFE',
  surface: '#FFFFFF',

  textPrimary: '#1A1D2E',
  textSecondary: '#6B7280',
  textOnPrimary: '#FFFFFF',
  textOnPrimaryMuted: 'rgba(255, 255, 255, 0.85)',

  border: '#E6E8F0',
  rating: '#FFB800',
  success: '#22C55E',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const gradients = {
  primary: `linear-gradient(135deg, ${colors.primaryLight} 0%, ${colors.primary} 100%)`,
  brand: `linear-gradient(135deg, ${colors.teal} 0%, ${colors.tealMid} 100%)`,
  splash: `linear-gradient(155deg, ${colors.teal} 0%, ${colors.tealMid} 45%, ${colors.tealDeep} 100%)`,
  background: `linear-gradient(180deg, ${colors.backgroundTint} 0%, ${colors.background} 55%, ${colors.surface} 100%)`,
} as const;
