import { Share } from 'react-native';

export async function shareBook(title: string, link: string): Promise<'shared' | 'copied'> {
  await Share.share({ title, message: `${title}\n${link}` });
  return 'shared';
}
