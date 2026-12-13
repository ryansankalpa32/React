import { ActivityIndicator } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { usePalette } from '@/theme/usePalette';

import { AuthForm } from './AuthForm';
import { restoreSession } from './authSession';

export function SessionEntryScreen() {
  const colors = usePalette();
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);

  if (status === 'unavailable') {
    return (
      <AuthForm title="Session unavailable" description="We could not check your saved session. Check your connection and try again.">
        <ActionButton label="Try again" onPress={() => void dispatch(restoreSession())} />
      </AuthForm>
    );
  }

  return (
    <AuthForm title="Opening ReadList">
      <ActivityIndicator accessibilityLabel="Checking your session" color={colors.primary} />
    </AuthForm>
  );
}
