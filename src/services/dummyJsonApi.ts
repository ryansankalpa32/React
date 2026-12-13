import { createApi } from '@reduxjs/toolkit/query/react';

import { createApiBaseQuery } from './apiBaseQuery';

export const dummyJsonBaseUrl = 'https://dummyjson.com';

export const dummyJsonApi = createApi({
  reducerPath: 'dummyJsonApi',
  baseQuery: createApiBaseQuery(dummyJsonBaseUrl),
  endpoints: () => ({}),
});
