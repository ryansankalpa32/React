import { createApi } from '@reduxjs/toolkit/query/react';

import { normalizeAuthor, normalizeWork, type BookDetails } from '../features/books/bookDetails';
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
    getWork: build.query<BookDetails, string>({
      keepUnusedDataFor: 300,
      async queryFn(id, _api, _options, baseQuery) {
        const result = await baseQuery(`/works/${id}.json`);
        if (result.error) return { error: result.error };
        const work = normalizeWork(result.data, id);
        return work ? { data: work } : {
          error: { kind: 'response', message: 'Open Library returned unreadable book details.' },
        };
      },
    }),
    getAuthor: build.query<string | null, string>({
      keepUnusedDataFor: 900,
      async queryFn(id, _api, _options, baseQuery) {
        const result = await baseQuery(`/authors/${id}.json`);
        return result.error ? { error: result.error } : { data: normalizeAuthor(result.data) ?? null };
      },
    }),
  }),
});

export const { useSearchBooksQuery, useGetWorkQuery, useGetAuthorQuery } = openLibraryApi;
