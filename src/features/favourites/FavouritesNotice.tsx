import { Feedback } from '@/components/Feedback';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import { accountId, loadFavourites, saveFavourites } from './favouritesStorage';

export function FavouritesNotice() {
  const dispatch = useAppDispatch();
  const id = useAppSelector(accountId);
  const account = useAppSelector((state) => id === undefined ? undefined : state.favourites[id]);

  if (id === undefined) return null;
  if (account?.status === 'failed') {
    return <Feedback title="Couldn’t load favourites" kind="error" onRetry={() => void dispatch(loadFavourites(id))} />;
  }
  if (account?.saveFailed) {
    return <Feedback title="Couldn’t save favourites" detail="Retry to save your latest changes."
      kind="error" onRetry={() => dispatch(saveFavourites())} />;
  }
  return null;
}
