export const colors = {
  primary: '#6115CD',

  background: '#F5F8FD',
  surface: '#FFFFFF',

  textPrimary: '#111416',
  textSecondary: '#57626F',
  textInverse: '#FFFFFF',

  borderLight: '#EFF2F7',

  likeActive: '#FF2B75',
  likeInactive: '#57626F',

  skeleton: '#E5E5EA',

  lockedOverlay: 'rgba(0,0,0,0.52)',
} as const;

export const spacing = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 4,
  full: 9999,
} as const;

export const fonts = {
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

export const typography = {
  size: {
    sm: 13,
    md: 15,
    lg: 18,
    xl: 20,
    xxl: 26,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
  },
} as const;
