import { normalizeWorkId } from './bookSearch';

export function bookShareLink(value: unknown): string | undefined {
  const id = normalizeWorkId(value);
  return id ? `readlist://book/${id}` : undefined;
}

export function rewriteReadListLink(path: string): string {
  const bookPath = /^readlist:\/\/\/?book(?=[/?#]|$)/i.exec(path);
  if (!bookPath) return path;

  try {
    const id = /^\/(OL\d+W)$/.exec(decodeURIComponent(path.slice(bookPath[0].length)))?.[1];
    return id ? `/book/${id}` : '/book';
  } catch {
    return '/book';
  }
}
