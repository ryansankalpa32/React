import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { ScreenPanel } from '@/components/ScreenPanel';
import { signOut } from '@/features/auth/authSession';
import { SampleBookButton } from '@/features/books/SampleBookButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { colors, typography } from '@/theme/tokens';

export function WelcomeScreen() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);

  if (auth.status !== 'signedIn' && auth.status !== 'signingOut') {
    return null;
  }

  async function handleSignOut() {
    setError(null);
    try {
      await dispatch(signOut());
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Sign-out failed. Try again.');
    }
  }

  return (
    <ScreenPanel title="ReadList">
      <Text style={styles.description}>Welcome, {auth.user.firstName} {auth.user.lastName}.</Text>
      <Text style={styles.description}>Discover books, save your favourites, and share your next read.</Text>
      <SampleBookButton />
      {error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
      <ActionButton label="Sign out" busy={auth.status === 'signingOut'} onPress={() => void handleSignOut()} />
    </ScreenPanel>
  );
}

const styles = StyleSheet.create({
  description: {
    ...typography.body,
    color: colors.secondaryText,
  },
  error: {
    color: colors.error,
  },
});
