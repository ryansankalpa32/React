import type { Href } from 'expo-router';

export type BookRouteParams = { bookId: string };

export function bookDetailsHref(bookId: BookRouteParams['bookId']) {
  return {
    pathname: '/book/[bookId]',
    params: { bookId },
  } satisfies Href;
}
