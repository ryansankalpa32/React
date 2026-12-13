import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { restoreSession } from '@/features/auth/authSession';
import { accountId, loadFavourites } from '@/features/favourites/favouritesStorage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { store } from '@/store/store';
import { restoreTheme } from '@/theme/themeStorage';
import { usePalette } from '@/theme/usePalette';

function AppNavigator() {
  const dispatch = useAppDispatch();
  const colors = usePalette();
  const mode = useAppSelector((state) => state.theme.mode);
  const status = useAppSelector((state) => state.auth.status);
  const id = useAppSelector(accountId);
  const canSignIn = status === 'signedOut' || status === 'signingIn';
  const canRead = status === 'signedIn' || status === 'signingOut';
  const isCheckingSession = !canSignIn && !canRead;

  useEffect(() => {
    void dispatch(restoreSession());
    void dispatch(restoreTheme());
  }, [dispatch]);

  useEffect(() => {
    if (id !== undefined) void dispatch(loadFavourites(id));
  }, [dispatch, id]);

  const base = mode === 'dark' ? DarkTheme : DefaultTheme;
  const theme = { ...base, colors: { ...base.colors, background: colors.background,
    card: colors.surface, text: colors.text, border: colors.border, primary: colors.primary } };

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Protected guard={isCheckingSession} redirectTo={canRead ? '(tabs)' : '(auth)'}>
          <Stack.Screen name="index" />
        </Stack.Protected>
        <Stack.Protected guard={canSignIn} redirectTo={canRead ? '(tabs)' : 'index'}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={canRead} redirectTo={canSignIn ? '(auth)' : 'index'}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Screen name="book/[bookId]" dangerouslySingular />
        <Stack.Screen name="book/index" dangerouslySingular />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
