export const colors = {
  background: '#F4EFE6',
  surface: '#FFFCF6',
  text: '#243328',
  secondaryText: '#4D594E',
  primary: '#31563D',
  onPrimary: '#FFFFFF',
  border: '#858F85',
  error: '#9C2727',
} as const;

export const spacing = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  md: 10,
  lg: 20,
} as const;

export const typography = {
  title: { fontSize: 36, fontWeight: '700' },
  body: { fontSize: 17, lineHeight: 25 },
} as const;
