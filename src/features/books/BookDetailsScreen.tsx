import { skipToken } from '@reduxjs/toolkit/query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/ActionButton';
import { Feedback } from '@/components/Feedback';
import { IconButton } from '@/components/IconButton';
import { SessionEntryScreen } from '@/features/auth/SessionEntryScreen';
import { FavouriteButton } from '@/features/favourites/FavouriteButton';
import { FavouritesNotice } from '@/features/favourites/FavouritesNotice';
import { useGetAuthorQuery, useGetWorkQuery } from '@/services/openLibraryApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { radius, spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

import { BookCover } from './BookCover';
import { bookShareLink } from './bookLinks';
import type { BookRouteParams } from './bookRoutes';
import { normalizeWorkId } from './bookSearch';
import { rememberBook } from './pendingBook';
import { shareBook } from './shareBook';

function BookPage({ children }: { children: ReactNode }) {
  const { styles } = useStyles(createStyles);
  const router = useRouter();
  const signedIn = useAppSelector((state) => state.auth.status === 'signedIn');

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <IconButton icon="arrow-left" label="Back" onPress={() => {
          if (router.canGoBack()) router.back();
          else router.replace(signedIn ? '/reading' : '/login');
        }} />
        <Text accessibilityRole="header" style={styles.heading}>Book Details</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

function WorkContent({ id }: { id: string }) {
  const { styles } = useStyles(createStyles);
  const { data: work, error, isFetching, refetch } = useGetWorkQuery(id);
  const [shareStatus, setShareStatus] = useState<string>();
  const [sharing, setSharing] = useState(false);
  const needsAuthors = work?.authors.length === 0;
  const first = useGetAuthorQuery(needsAuthors ? work.authorIds[0] ?? skipToken : skipToken);
  const second = useGetAuthorQuery(needsAuthors && (first.isSuccess || first.isError)
    ? work.authorIds[1] ?? skipToken : skipToken);

  if (!work) {
    if (isFetching) return <Feedback title="Loading book…" kind="loading" />;
    if (error && 'status' in error && error.status === 404) {
      return <Feedback title="Book unavailable" detail="Open Library could not find this work." kind="error" />;
    }
    return <Feedback title="Couldn’t load this book" kind="error"
      detail={error && 'kind' in error ? error.message : undefined} onRetry={() => void refetch()} />;
  }

  const authors = work.authors.length ? work.authors
    : [first.data, second.data].filter((name): name is string => typeof name === 'string');
  const book = { id, title: work.title, authors, coverId: work.coverId, firstPublished: work.firstPublished };
  const link = bookShareLink(id);

  async function handleShare() {
    if (!link || sharing) return;
    setSharing(true);
    setShareStatus(undefined);
    try {
      const result = await shareBook(book.title, link);
      if (result === 'copied') setShareStatus('Book link copied.');
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        setShareStatus('Couldn’t share this book. Try again.');
      }
    } finally {
      setSharing(false);
    }
  }

  return (
    <>
      <View style={styles.hero}>
        <BookCover coverId={work.coverId} large />
        <View style={styles.identity}>
          <Text accessibilityRole="header" style={styles.title}>{work.title}</Text>
          <Text style={styles.body}>{authors.join(', ') || (first.isFetching ? 'Finding the author…' : 'Unknown author')}</Text>
          {work.firstPublished !== undefined && <Text style={styles.body}>First published {work.firstPublished}</Text>}
          <Text style={styles.workId}>{id}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <View style={styles.share}><ActionButton label="Share book" busy={sharing} onPress={() => void handleShare()} /></View>
        <FavouriteButton book={book} />
      </View>
      {shareStatus && <Text accessibilityLiveRegion="polite" style={styles.body}>{shareStatus}</Text>}
      <FavouritesNotice />
      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.heading}>About the book</Text>
        <Text style={styles.body}>{work.description ?? 'No description is available for this work.'}</Text>
      </View>
      {work.subjects.length > 0 && (
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.heading}>Subjects</Text>
          <View style={styles.subjects}>
            {work.subjects.slice(0, 18).map((subject) => (
              <Text key={subject} style={styles.subject}>{subject}</Text>
            ))}
          </View>
        </View>
      )}
    </>
  );
}

export function BookDetailsScreen() {
  const { bookId } = useLocalSearchParams<Partial<BookRouteParams>>();
  const id = normalizeWorkId(bookId);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const status = useAppSelector((state) => state.auth.status);
  const sent = useRef<string>(undefined);
  const canRead = status === 'signedIn' || status === 'signingOut';
  const needsLogin = status === 'signedOut' || status === 'signingIn';

  useEffect(() => {
    if (needsLogin && id && sent.current !== id) {
      sent.current = id;
      dispatch(rememberBook(id));
      router.replace('/login');
    }
  }, [dispatch, id, needsLogin, router]);

  if (!id) {
    return <BookPage><Feedback title="Invalid book link" detail="Open a ReadList link with a valid Open Library work ID." kind="error" /></BookPage>;
  }
  if (!canRead) return <SessionEntryScreen />;

  return <BookPage><WorkContent key={id} id={id} /></BookPage>;
}

const createStyles = (colors: Palette) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  topBar: { width: '100%', maxWidth: 720, alignSelf: 'center', flexDirection: 'row',
    alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  content: { padding: spacing.lg, gap: spacing.md, width: '100%', maxWidth: 720, alignSelf: 'center' },
  hero: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.md,
    backgroundColor: colors.surface, padding: spacing.md, borderRadius: radius.lg },
  identity: { flex: 1, minWidth: 136, gap: spacing.sm },
  title: { color: colors.text, fontSize: 26, fontWeight: '700' },
  heading: { color: colors.text, fontSize: 20, fontWeight: '700' },
  body: { ...typography.body, color: colors.secondaryText },
  workId: { color: colors.secondaryText, fontSize: 13 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  share: { flex: 1 },
  section: { gap: spacing.sm, backgroundColor: colors.surface, padding: spacing.md, borderRadius: radius.md },
  subjects: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  subject: { color: colors.text, backgroundColor: colors.background, paddingHorizontal: spacing.sm,
    paddingVertical: 5, borderRadius: radius.md, maxWidth: '100%' },
});
