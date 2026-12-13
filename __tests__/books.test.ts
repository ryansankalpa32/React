import { bookShareLink, rewriteReadListLink } from '@/features/books/bookLinks';
import { normalizeAuthor, normalizeWork } from '@/features/books/bookDetails';
import { normalizeSearchResponse, normalizeWorkId } from '@/features/books/bookSearch';

test('normalizes work IDs and ignores duplicate works and edition keys in search results', () => {
  expect(normalizeWorkId('/works/OL82563W')).toBe('OL82563W');
  expect(normalizeWorkId('/books/OL82563M')).toBeUndefined();
  expect(normalizeSearchResponse({ docs: [
    { key: '/works/OL82563W', title: ' The Hobbit ', author_name: ['J. R. R. Tolkien', null], cover_i: -1 },
    { key: 'OL82563W', title: 'Duplicate' },
    { key: 'OL82563M', title: 'Edition' },
  ] })).toEqual([{ id: 'OL82563W', title: 'The Hobbit', authors: ['J. R. R. Tolkien'] }]);
});

test('extracts work descriptions, covers, author references and subjects from inconsistent API fields', () => {
  expect(normalizeWork({
    title: ' The Hobbit ',
    description: { value: ' There and back again. ' },
    authors: [{ author: { key: '/authors/OL26320A' } }, { key: '/works/OL82563W' }],
    covers: [-1, 1200],
    first_publish_date: 'September 1937',
    subjects: [' Fantasy ', 'Fantasy', 3],
  }, 'OL82563W')).toEqual({
    id: 'OL82563W',
    title: 'The Hobbit',
    description: 'There and back again.',
    authors: [],
    authorIds: ['OL26320A'],
    coverId: 1200,
    firstPublished: 1937,
    subjects: ['Fantasy'],
  });
  expect(normalizeWork({ title: 'The Hobbit', description: 'A plain description.' }, 'OL82563W')?.description)
    .toBe('A plain description.');
  expect(normalizeAuthor({ name: ' J. R. R. Tolkien ' })).toBe('J. R. R. Tolkien');
  expect(normalizeWork({ error: 'not found' }, 'OL82563W')).toBeUndefined();
});

test('generates canonical book links and routes invalid book links to the error screen', () => {
  expect(bookShareLink('/works/OL82563W')).toBe('readlist://book/OL82563W');
  expect(bookShareLink('OL82563M')).toBeUndefined();
  expect(rewriteReadListLink('readlist://book/OL82563W')).toBe('/book/OL82563W');
  expect(rewriteReadListLink('readlist:///book/%4FL82563W')).toBe('/book/OL82563W');
  for (const path of ['', '/OL82563M', '/%CE', '/OL82563W/extra', '/OL82563W?extra=1']) {
    expect(rewriteReadListLink(`readlist://book${path}`)).toBe('/book');
  }
  expect(rewriteReadListLink('/reading')).toBe('/reading');
});
