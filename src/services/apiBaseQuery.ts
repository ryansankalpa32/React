import { fetchBaseQuery, type FetchBaseQueryError } from '@reduxjs/toolkit/query';

import type { ApiError } from '../types/api';

export const apiTimeoutMs = 15_000;

export function getHttpError(status: number): ApiError {
  switch (status) {
    case 401:
      return { kind: 'http', status, message: 'Sign in and try again.' };
    case 403:
      return { kind: 'http', status, message: 'You don’t have access to this resource.' };
    case 404:
      return { kind: 'http', status, message: 'The requested resource could not be found.' };
    case 429:
      return { kind: 'http', status, message: 'Too many requests. Wait a moment and try again.' };
    default:
      return {
        kind: 'http',
        status,
        message: status >= 500
          ? 'The service is temporarily unavailable. Try again later.'
          : 'The request could not be completed.',
      };
  }
}

function normalizeApiError(error: FetchBaseQueryError): ApiError {
  if (typeof error.status === 'number') {
    return getHttpError(error.status);
  }

  switch (error.status) {
    case 'FETCH_ERROR':
      return { kind: 'network', message: 'Check your internet connection and try again.' };
    case 'TIMEOUT_ERROR':
      return { kind: 'timeout', message: 'The request timed out. Try again.' };
    case 'PARSING_ERROR':
      if (error.originalStatus >= 400) {
        return getHttpError(error.originalStatus);
      }
      return { kind: 'response', message: 'The service returned an unreadable response.' };
    default:
      return { kind: 'unexpected', message: 'Something went wrong. Try again.' };
  }
}

export function createApiBaseQuery(baseUrl: string) {
  const baseQuery = fetchBaseQuery({ baseUrl, timeout: apiTimeoutMs });

  return async (...args: Parameters<typeof baseQuery>) => {
    const result = await baseQuery(...args);
    if (result.error) {
      return { ...result, error: normalizeApiError(result.error) };
    }
    return result;
  };
}
