import { configureStore, type ThunkAction, type UnknownAction } from '@reduxjs/toolkit';

import { authReducer } from '../features/auth/authSlice';
import { pendingBookReducer } from '../features/books/pendingBook';
import { favouritesReducer } from '../features/favourites/favouritesSlice';
import { dummyJsonApi } from '../services/dummyJsonApi';
import { openLibraryApi } from '../services/openLibraryApi';
import { themeReducer } from '../theme/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    pendingBook: pendingBookReducer,
    theme: themeReducer,
    [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
    [openLibraryApi.reducerPath]: openLibraryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(dummyJsonApi.middleware, openLibraryApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<Result = void> = ThunkAction<Result, RootState, unknown, UnknownAction>;
