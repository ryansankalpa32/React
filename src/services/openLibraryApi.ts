import { createApi } from '@reduxjs/toolkit/query/react';

import { createApiBaseQuery } from './apiBaseQuery';

export const openLibraryApi = createApi({
  reducerPath: 'openLibraryApi',
  baseQuery: createApiBaseQuery('https://openlibrary.org'),
  endpoints: () => ({}),
});
