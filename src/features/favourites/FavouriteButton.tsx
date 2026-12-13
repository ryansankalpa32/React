import { IconButton } from '@/components/IconButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import type { BookSummary } from '../books/bookSearch';
import { accountId, toggleFavourite } from './favouritesStorage';

export function FavouriteButton({ book }: { book: BookSummary }) {
  const dispatch = useAppDispatch();
  const account = useAppSelector((state) => {
    const id = accountId(state);
    return id === undefined ? undefined : state.favourites[id];
  });
  const selected = account?.books.some(({ id }) => id === book.id) ?? false;

  return (
    <IconButton icon="heart" selected={selected} disabled={account?.status !== 'ready'}
      label={`${selected ? 'Remove' : 'Save'} ${book.title} ${selected ? 'from' : 'to'} favourites`}
      onPress={() => dispatch(toggleFavourite(book))} />
  );
}
