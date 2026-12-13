import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { restoreSession } from '@/features/auth/authSession';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { store } from '@/store/store';
import { colors } from '@/theme/tokens';

function AppNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const canSignIn = status === 'signedOut' || status === 'signingIn';
  const canRead = status === 'signedIn' || status === 'signingOut';
  const isCheckingSession = !canSignIn && !canRead;

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={isCheckingSession} redirectTo={canRead ? '(tabs)' : '(auth)'}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={canSignIn} redirectTo={canRead ? '(tabs)' : 'index'}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={canRead} redirectTo={canSignIn ? '(auth)' : 'index'}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="book/[bookId]"
          options={{
            headerShown: true,
            title: 'Book details',
            headerTintColor: colors.text,
            headerStyle: { backgroundColor: colors.surface },
            headerBackButtonDisplayMode: 'minimal',
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <AppNavigator />
    </Provider>
  );
}
