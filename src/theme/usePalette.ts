import { useMemo } from 'react';

import { useAppSelector } from '@/store/hooks';

import { darkColors, lightColors, type Palette } from './tokens';

export function usePalette(): Palette {
  return useAppSelector((state) => state.theme.mode === 'dark' ? darkColors : lightColors);
}

export function useStyles<T>(create: (colors: Palette) => T) {
  const colors = usePalette();
  return { colors, styles: useMemo(() => create(colors), [colors, create]) };
}
