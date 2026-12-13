import { IconButton } from '@/components/IconButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import { toggleTheme } from './themeStorage';

export function ThemeToggle() {
  const dispatch = useAppDispatch();
  const dark = useAppSelector((state) => state.theme.mode === 'dark');
  return <IconButton icon={dark ? 'sun' : 'moon'} label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    onPress={() => dispatch(toggleTheme())} />;
}
