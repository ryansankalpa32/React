import { z } from 'zod';

import { apiTimeoutMs, getHttpError } from '../../services/apiBaseQuery';
import { dummyJsonBaseUrl } from '../../services/dummyJsonApi';
import {
  authUserSchema,
  sessionTokensSchema,
  type LoginValues,
  type RegistrationValues,
} from './authSchemas';

const loginResponseSchema = authUserSchema.extend(sessionTokensSchema.shape);
const registrationResponseSchema = z.object({ id: z.number().int().positive() });

export class AuthRequestError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = 'AuthRequestError';
  }
}

// Keep credentials and token-bearing responses outside Redux actions and caches.
async function requestAuth<T>(path: string, schema: z.ZodType<T>, options: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), apiTimeoutMs);
  const invalidResponse = 'The sign-in service returned an unreadable response.';

  try {
    const response = await fetch(`${dummyJsonBaseUrl}${path}`, {
      ...options,
      credentials: 'omit',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new AuthRequestError(getHttpError(response.status).message, response.status);
    }

    const payload: unknown = await response.json().catch(() => {
      throw new AuthRequestError(invalidResponse);
    });
    const result = schema.safeParse(payload);
    if (!result.success) {
      throw new AuthRequestError(invalidResponse);
    }
    return result.data;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new AuthRequestError('The request timed out. Try again.');
    }
    if (error instanceof AuthRequestError) {
      throw error;
    }
    throw new AuthRequestError('Check your internet connection and try again.');
  } finally {
    clearTimeout(timeout);
  }
}

function postJson(body: object): RequestInit {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export async function login(values: LoginValues) {
  try {
    const { accessToken, refreshToken, ...user } = await requestAuth(
      '/auth/login', loginResponseSchema, postJson(values),
    );
    return { user, tokens: { accessToken, refreshToken } };
  } catch (error) {
    if (error instanceof AuthRequestError && (error.status === 400 || error.status === 401)) {
      throw new AuthRequestError('Incorrect username or password.', error.status);
    }
    throw error;
  }
}

export function register(values: RegistrationValues) {
  return requestAuth('/users/add', registrationResponseSchema, postJson(values));
}

export function getAuthUser(accessToken: string) {
  return requestAuth('/auth/me', authUserSchema, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

export function refreshSession(refreshToken: string) {
  return requestAuth('/auth/refresh', sessionTokensSchema, postJson({ refreshToken }));
}
