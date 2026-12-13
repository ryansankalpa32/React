import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Text } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { useAppDispatch } from '@/store/hooks';

import { AuthError, AuthField, AuthForm, AuthLink, authTextStyles } from './AuthForm';
import { loginSchema, type LoginValues } from './authSchemas';
import { signIn } from './authSession';

export function LoginScreen() {
  const { registered } = useLocalSearchParams<{ registered?: string }>();
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setError(null);
    try {
      await dispatch(signIn(values));
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Sign-in failed. Try again.');
    }
  });

  return (
    <AuthForm title="Sign in to ReadList" description="Use an existing DummyJSON demo account.">
      {registered === 'true' && (
        <Text accessibilityLiveRegion="polite" style={authTextStyles.notice}>
          Demo registration completed. Sign in with an existing DummyJSON demo account.
        </Text>
      )}
      <AuthField label="Username" name="username" control={control} autoComplete="username" editable={!isSubmitting} />
      <AuthField
        label="Password"
        name="password"
        control={control}
        autoComplete="current-password"
        editable={!isSubmitting}
        secureTextEntry
      />
      <AuthError message={error} />
      <ActionButton label="Sign in" busy={isSubmitting} onPress={() => void submit()} />
      <AuthLink href="/register" label="Try demo registration" disabled={isSubmitting} />
    </AuthForm>
  );
}
