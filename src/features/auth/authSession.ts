import type { AppThunk } from '../../store/store';
import { AuthRequestError, getAuthUser, login, refreshSession } from './authApi';
import type { LoginValues } from './authSchemas';
import { authActions } from './authSlice';
import { clearTokens, readTokens, saveTokens } from './tokenStorage';

function isRejectedToken(error: unknown) {
  return error instanceof AuthRequestError && (error.status === 401 || error.status === 403);
}

async function validateAccessToken(accessToken: string) {
  try {
    return await getAuthUser(accessToken);
  } catch (error) {
    if (isRejectedToken(error)) {
      return null;
    }
    throw error;
  }
}

async function renewTokens(refreshToken: string) {
  try {
    return await refreshSession(refreshToken);
  } catch (error) {
    if (isRejectedToken(error) || (error instanceof AuthRequestError && error.status === 400)) {
      return null;
    }
    throw error;
  }
}

async function readSessionUser() {
  const tokens = await readTokens();
  if (!tokens) {
    return null;
  }

  const user = await validateAccessToken(tokens.accessToken);
  if (user) {
    return user;
  }

  const renewed = await renewTokens(tokens.refreshToken);
  if (!renewed) {
    await clearTokens();
    return null;
  }

  await saveTokens(renewed);
  const renewedUser = await validateAccessToken(renewed.accessToken);
  if (!renewedUser) {
    await clearTokens();
  }
  return renewedUser;
}

export function restoreSession(): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const { status } = getState().auth;
    if (status !== 'initializing' && status !== 'unavailable') {
      return;
    }

    dispatch(authActions.restoreStarted());
    try {
      const user = await readSessionUser();
      dispatch(user ? authActions.sessionEstablished(user) : authActions.sessionCleared());
    } catch {
      dispatch(authActions.restoreUnavailable());
    }
  };
}

export function signIn(values: LoginValues): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    if (getState().auth.status !== 'signedOut') {
      return;
    }

    dispatch(authActions.signInStarted());
    try {
      const { user, tokens } = await login(values);
      try {
        await saveTokens(tokens);
      } catch {
        throw new Error('This device could not save your session. Try signing in again.');
      }
      dispatch(authActions.sessionEstablished(user));
    } catch (error) {
      dispatch(authActions.sessionCleared());
      throw error;
    }
  };
}

export function signOut(): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const auth = getState().auth;
    if (auth.status !== 'signedIn') {
      return;
    }

    dispatch(authActions.signOutStarted());
    try {
      await clearTokens();
      dispatch(authActions.sessionCleared());
    } catch {
      dispatch(authActions.sessionEstablished(auth.user));
      throw new Error('This device could not clear your session. Try signing out again.');
    }
  };
}
