import type { BookSummary } from './bookSearch';

export interface BookDetails extends BookSummary {
  description?: string;
  subjects: string[];
  authorIds: string[];
}

export function objectRecord(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : undefined;
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function textList(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.flatMap((item) => {
    const entry = text(item);
    return entry ? [entry] : [];
  }))] : [];
}

export function normalizeWork(data: unknown, id: string): BookDetails | undefined {
  const work = objectRecord(data);
  if (!work || typeof work.title !== 'string') return undefined;

  const authors = Array.isArray(work.authors) ? work.authors : [];
  const names = textList(authors.map((entry) => objectRecord(entry)?.name));
  const authorIds = textList(authors.map((entry) => {
    const author = objectRecord(entry);
    const key = text(objectRecord(author?.author)?.key ?? author?.key);
    return key?.match(/^\/authors\/(OL\d+A)$/)?.[1];
  }));
  const coverId = Array.isArray(work.covers)
    ? work.covers.find((cover): cover is number => typeof cover === 'number' && Number.isSafeInteger(cover) && cover > 0)
    : undefined;
  const year = text(work.first_publish_date)?.match(/\b\d{4}\b/)?.[0];

  return {
    id,
    title: text(work.title) ?? 'Untitled book',
    authors: names,
    authorIds,
    description: text(work.description) ?? text(objectRecord(work.description)?.value),
    subjects: textList(work.subjects),
    coverId,
    firstPublished: year ? Number(year) : undefined,
  };
}

export function normalizeAuthor(data: unknown): string | undefined {
  return text(objectRecord(data)?.name);
}
