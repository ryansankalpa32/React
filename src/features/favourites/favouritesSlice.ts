import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { BookSummary } from '../books/bookSearch';

type AccountFavourites = {
  status: 'loading' | 'ready' | 'failed';
  books: BookSummary[];
  saveFailed: boolean;
};

type FavouritesState = Record<number, AccountFavourites | undefined>;

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {} as FavouritesState,
  reducers: {
    loading(state, { payload: accountId }: PayloadAction<number>) {
      state[accountId] = { status: 'loading', books: [], saveFailed: false };
    },
    loaded(state, { payload: { accountId, books } }: PayloadAction<{ accountId: number; books: BookSummary[] }>) {
      state[accountId] = { status: 'ready', books, saveFailed: false };
    },
    loadFailed(state, { payload: accountId }: PayloadAction<number>) {
      state[accountId] = { status: 'failed', books: [], saveFailed: false };
    },
    add(state, { payload: { accountId, book } }: PayloadAction<{ accountId: number; book: BookSummary }>) {
      const account = state[accountId];
      if (account?.status === 'ready' && !account.books.some(({ id }) => id === book.id)) {
        account.books.unshift(book);
      }
    },
    remove(state, { payload: { accountId, bookId } }: PayloadAction<{ accountId: number; bookId: string }>) {
      const account = state[accountId];
      if (account?.status === 'ready') account.books = account.books.filter(({ id }) => id !== bookId);
    },
    saveResult(state, { payload: { accountId, failed } }: PayloadAction<{ accountId: number; failed: boolean }>) {
      const account = state[accountId];
      if (account) account.saveFailed = failed;
    },
  },
});

export const favouritesActions = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
