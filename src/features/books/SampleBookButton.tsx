import { useRouter } from 'expo-router';

import { ActionButton } from '@/components/ActionButton';

import { bookDetailsHref } from './bookRoutes';

export function SampleBookButton() {
  const router = useRouter();

  return <ActionButton label="Open sample book" onPress={() => router.push(bookDetailsHref('OL82563W'))} />;
}
