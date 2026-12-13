import AsyncStorage from '@react-native-async-storage/async-storage';
import { z } from 'zod';

import type { AppThunk, RootState } from '../../store/store';
import type { BookSummary } from '../books/bookSearch';
import { favouritesActions } from './favouritesSlice';

const bookSchema = z.object({
  id: z.string().regex(/^OL\d+W$/),
  title: z.string().trim().min(1),
  authors: z.array(z.string()),
  firstPublished: z.number().int().positive().optional(),
  coverId: z.number().int().positive().optional(),
});

export function decodeFavourites(stored: string | null): BookSummary[] {
  if (!stored) return [];
  try {
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    const books = new Map<string, BookSummary>();
    for (const value of parsed) {
      const result = bookSchema.safeParse(value);
      if (result.success && !books.has(result.data.id)) books.set(result.data.id, result.data);
    }
    return [...books.values()];
  } catch {
    return [];
  }
}

export function accountId(state: RootState): number | undefined {
  return 'user' in state.auth ? state.auth.user.id : undefined;
}

const storageKey = (id: number) => `readlist.favourites.v1.${id}`;
const writes = new Map<number, Promise<void>>();

export function loadFavourites(id: number): AppThunk<Promise<void>> {
  return async (dispatch, getState) => {
    const status = getState().favourites[id]?.status;
    if (status === 'loading' || status === 'ready') return;
    dispatch(favouritesActions.loading(id));
    try {
      const books = decodeFavourites(await AsyncStorage.getItem(storageKey(id)));
      dispatch(favouritesActions.loaded({ accountId: id, books }));
    } catch {
      dispatch(favouritesActions.loadFailed(id));
    }
  };
}

export function saveFavourites(): AppThunk {
  return (dispatch, getState) => {
    const state = getState();
    const id = accountId(state);
    if (id === undefined || state.favourites[id]?.status !== 'ready') return;
    const value = JSON.stringify(state.favourites[id]?.books ?? []);
    const write = (writes.get(id) ?? Promise.resolve()).then(async () => {
      try {
        await AsyncStorage.setItem(storageKey(id), value);
        dispatch(favouritesActions.saveResult({ accountId: id, failed: false }));
      } catch {
        dispatch(favouritesActions.saveResult({ accountId: id, failed: true }));
      }
    });
    writes.set(id, write);
    void write.then(() => { if (writes.get(id) === write) writes.delete(id); });
  };
}

export function toggleFavourite(book: BookSummary): AppThunk {
  return (dispatch, getState) => {
    const state = getState();
    if (state.auth.status !== 'signedIn') return;
    const id = state.auth.user.id;
    const favourites = state.favourites[id];
    if (favourites?.status !== 'ready') return;
    if (favourites.books.some((entry) => entry.id === book.id)) {
      dispatch(favouritesActions.remove({ accountId: id, bookId: book.id }));
    } else {
      dispatch(favouritesActions.add({ accountId: id, book }));
    }
    dispatch(saveFavourites());
  };
}
