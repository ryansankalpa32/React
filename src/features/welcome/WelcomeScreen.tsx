import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/ActionButton';
import { signOut } from '@/features/auth/authSession';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { colors, radius, spacing, typography } from '@/theme/tokens';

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
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.panel}>
          <Text accessibilityRole="header" style={styles.title}>
            ReadList
          </Text>
          <Text style={styles.description}>Welcome, {auth.user.firstName} {auth.user.lastName}.</Text>
          <Text style={styles.description}>
            Discover books, save your favourites, and share your next read.
          </Text>
          {error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
          <ActionButton label="Sign out" busy={auth.status === 'signingOut'} onPress={() => void handleSignOut()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  panel: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  description: {
    ...typography.body,
    color: colors.secondaryText,
  },
  error: {
    color: colors.error,
  },
});
