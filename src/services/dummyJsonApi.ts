import { createApi } from '@reduxjs/toolkit/query/react';

import { createApiBaseQuery } from './apiBaseQuery';

export const dummyJsonApi = createApi({
  reducerPath: 'dummyJsonApi',
  baseQuery: createApiBaseQuery('https://dummyjson.com'),
  endpoints: () => ({}),
});
