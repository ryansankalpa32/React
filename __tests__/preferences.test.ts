import { favouritesActions, favouritesReducer } from '@/features/favourites/favouritesSlice';
import { decodeFavourites } from '@/features/favourites/favouritesStorage';
import { rememberBook, takePendingBook } from '@/features/books/pendingBook';
import { store } from '@/store/store';
import { themeActions, themeReducer } from '@/theme/themeSlice';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const book = { id: 'OL82563W', title: 'The Hobbit', authors: ['J. R. R. Tolkien'] };

test('keeps favourites unique and isolates each reader’s list', () => {
  const first = favouritesReducer(undefined, favouritesActions.loaded({ accountId: 1, books: [book] }));
  const second = favouritesReducer(first, favouritesActions.loaded({ accountId: 2, books: [book] }));
  const duplicate = favouritesReducer(second, favouritesActions.add({ accountId: 2, book }));
  expect(duplicate[2]?.books).toEqual([book]);
  const removed = favouritesReducer(duplicate, favouritesActions.remove({ accountId: 1, bookId: book.id }));
  expect(removed[1]?.books).toEqual([]);
  expect(removed[2]?.books).toEqual([book]);
});

test('restores valid unique favourites from partially malformed storage', () => {
  const stored = JSON.stringify([book, { ...book, title: 'Duplicate' }, { ...book, id: 'OL82563M' }, null]);
  expect(decodeFavourites(stored)).toEqual([book]);
  expect(decodeFavourites('bad JSON')).toEqual([]);
});

test('a late theme restore leaves the reader’s current selection in place', () => {
  const loading = themeReducer(undefined, themeActions.loading());
  const selected = themeReducer(loading, themeActions.selected('dark'));
  expect(themeReducer(selected, themeActions.restored('light')).mode).toBe('dark');
  expect(themeReducer(loading, themeActions.restored('dark')).mode).toBe('dark');
});

test('the pending book is consumed once when the signed-in layout opens', () => {
  store.dispatch(rememberBook('OL82563W'));
  store.dispatch(rememberBook('OL82563W'));
  expect(store.dispatch(takePendingBook())).toBe('OL82563W');
  expect(store.dispatch(takePendingBook())).toBeNull();
});
