import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthUser } from './authSchemas';

type AuthState =
  | { status: 'initializing' | 'restoring' | 'unavailable' | 'signedOut' | 'signingIn' }
  | { status: 'signedIn' | 'signingOut'; user: AuthUser };

const getInitialState = (): AuthState => ({ status: 'initializing' });

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState,
  reducers: {
    restoreStarted: (): AuthState => ({ status: 'restoring' }),
    restoreUnavailable: (): AuthState => ({ status: 'unavailable' }),
    signInStarted: (): AuthState => ({ status: 'signingIn' }),
    signOutStarted: (state): AuthState => (
      state.status === 'signedIn' ? { status: 'signingOut', user: state.user } : state
    ),
    sessionEstablished: (_state, action: PayloadAction<AuthUser>): AuthState => ({
      status: 'signedIn',
      user: action.payload,
    }),
    sessionCleared: (): AuthState => ({ status: 'signedOut' }),
  },
});

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
