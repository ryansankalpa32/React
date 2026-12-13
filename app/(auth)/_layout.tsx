import { Stack } from 'expo-router';

import { usePalette } from '@/theme/usePalette';

export const unstable_settings = { anchor: 'login' };

export default function AuthLayout() {
  const colors = usePalette();
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}
