import * as SecureStore from 'expo-secure-store';

import { sessionTokensSchema, type SessionTokens } from './authSchemas';

const tokenKey = 'readlist.auth.tokens.v1';

export async function readTokens(): Promise<SessionTokens | null> {
  const stored = await SecureStore.getItemAsync(tokenKey);
  if (stored === null) {
    return null;
  }

  try {
    const result = sessionTokensSchema.safeParse(JSON.parse(stored));
    if (result.success) {
      return result.data;
    }
  } catch {
    // A malformed stored session is cleared below.
  }

  await clearTokens();
  return null;
}

export function saveTokens(tokens: SessionTokens) {
  return SecureStore.setItemAsync(tokenKey, JSON.stringify(tokens), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

export function clearTokens() {
  return SecureStore.deleteItemAsync(tokenKey);
}
