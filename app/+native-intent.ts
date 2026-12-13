import { rewriteReadListLink } from '@/features/books/bookLinks';

export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  return rewriteReadListLink(path);
}
