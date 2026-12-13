import { Redirect } from 'expo-router';
import { ActivityIndicator } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { colors } from '@/theme/tokens';

import { AuthForm } from './AuthForm';
import { restoreSession } from './authSession';

export function SessionEntryScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);

  switch (status) {
    case 'signedOut':
    case 'signingIn':
      return <Redirect href="/login" />;
    case 'signedIn':
    case 'signingOut':
      return <Redirect href="/reading" />;
    case 'unavailable':
      return (
        <AuthForm title="Session unavailable" description="We could not check your saved session. Check your connection and try again.">
          <ActionButton label="Try again" onPress={() => void dispatch(restoreSession())} />
        </AuthForm>
      );
    default:
      return (
        <AuthForm title="Opening ReadList">
          <ActivityIndicator accessibilityLabel="Checking your session" color={colors.primary} />
        </AuthForm>
      );
  }
}
