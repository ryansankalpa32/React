import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { ActionButton } from '@/components/ActionButton';

import { AuthError, AuthField, AuthForm, AuthLink } from './AuthForm';
import { register } from './authApi';
import { registrationSchema, type RegistrationValues } from './authSchemas';

export function RegisterScreen() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { firstName: '', lastName: '', username: '', email: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setError(null);
    try {
      await register(values);
      router.dismissTo({ pathname: '/login', params: { registered: 'true' } });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Demo registration failed. Try again.');
    }
  });

  return (
    <AuthForm
      title="Demo registration"
      description="DummyJSON simulates registration. Use sample details and a throwaway password. Sign-in requires an existing demo account."
    >
      <AuthField label="First name" name="firstName" control={control} autoCapitalize="words" editable={!isSubmitting} />
      <AuthField label="Last name" name="lastName" control={control} autoCapitalize="words" editable={!isSubmitting} />
      <AuthField label="Username" name="username" control={control} editable={!isSubmitting} />
      <AuthField label="Email" name="email" control={control} keyboardType="email-address" editable={!isSubmitting} />
      <AuthField label="Demo password" name="password" control={control} editable={!isSubmitting} secureTextEntry />
      <AuthError message={error} />
      <ActionButton label="Submit demo registration" busy={isSubmitting} onPress={() => void submit()} />
      <AuthLink href="/login" label="Back to sign in" disabled={isSubmitting} dismissTo />
    </AuthForm>
  );
}
