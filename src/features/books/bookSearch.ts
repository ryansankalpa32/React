export interface OpenLibrarySearchResponse {
  docs: unknown[];
}

export interface OpenLibrarySearchDocument {
  key?: unknown;
  title?: unknown;
  author_name?: unknown;
  first_publish_year?: unknown;
  cover_i?: unknown;
}

export interface BookSummary {
  id: string;
  title: string;
  authors: string[];
  firstPublished?: number;
  coverId?: number;
}

export const discoveryQuery = 'subject:fiction';

export function normalizeWorkId(key: unknown): string | undefined {
  return typeof key === 'string' ? /^(?:\/works\/)?(OL\d+W)$/.exec(key.trim())?.[1] : undefined;
}

function isSearchResponse(value: unknown): value is OpenLibrarySearchResponse {
  return typeof value === 'object' && value !== null && 'docs' in value && Array.isArray(value.docs);
}

function isSearchDocument(value: unknown): value is OpenLibrarySearchDocument {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function positiveInteger(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : undefined;
}

export function normalizeSearchResponse(response: unknown): BookSummary[] | undefined {
  if (!isSearchResponse(response)) {
    return undefined;
  }

  const books = new Map<string, BookSummary>();
  for (const doc of response.docs) {
    if (!isSearchDocument(doc)) {
      continue;
    }

    const id = normalizeWorkId(doc.key);
    if (!id || books.has(id)) {
      continue;
    }

    const authors = Array.isArray(doc.author_name) ? doc.author_name.map(cleanText).filter(Boolean) : [];
    books.set(id, {
      id,
      title: cleanText(doc.title) || 'Untitled book',
      authors,
      firstPublished: positiveInteger(doc.first_publish_year),
      coverId: positiveInteger(doc.cover_i),
    });
  }

  return [...books.values()];
}
