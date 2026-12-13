import { createApi } from '@reduxjs/toolkit/query/react';

import { normalizeSearchResponse, type BookSummary } from '../features/books/bookSearch';
import { createApiBaseQuery } from './apiBaseQuery';

const searchFields = 'key,title,author_name,first_publish_year,cover_i';

export const openLibraryApi = createApi({
  reducerPath: 'openLibraryApi',
  baseQuery: createApiBaseQuery('https://openlibrary.org'),
  endpoints: (build) => ({
    searchBooks: build.query<BookSummary[], string>({
      keepUnusedDataFor: 300,
      async queryFn(query, _api, _options, baseQuery) {
        const result = await baseQuery({
          url: '/search.json',
          params: { q: query, fields: searchFields, limit: 24 },
          headers: { Accept: 'application/json' },
        });
        if (result.error) {
          return { error: result.error };
        }

        const books = normalizeSearchResponse(result.data);
        if (!books) {
          return { error: { kind: 'response', message: 'Open Library returned an unreadable response.' } };
        }
        return { data: books };
      },
    }),
  }),
});

export const { useSearchBooksQuery } = openLibraryApi;
