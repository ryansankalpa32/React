import Feather from '@expo/vector-icons/Feather';
import { useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/ActionButton';
import { signOut } from '@/features/auth/authSession';
import { useSearchBooksQuery } from '@/services/openLibraryApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { colors, radius, spacing, typography } from '@/theme/tokens';

import { BookCard } from './BookCard';
import { discoveryQuery, type BookSummary } from './bookSearch';

const emptyBooks: BookSummary[] = [];

function renderBook({ item }: ListRenderItemInfo<BookSummary>) {
  return <BookCard book={item} />;
}

function bookKey(book: BookSummary) {
  return book.id;
}

function BookSeparator() {
  return <View style={styles.separator} />;
}

export function HomeScreen() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const list = useRef<FlatList<BookSummary>>(null);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState(discoveryQuery);
  const [signOutError, setSignOutError] = useState<string>();
  const canRead = auth.status === 'signedIn' || auth.status === 'signingOut';
  const { currentData, error, isFetching, refetch } = useSearchBooksQuery(query, { skip: !canRead });

  if (!canRead) {
    return null;
  }

  const isDiscovering = query === discoveryQuery;
  const signingOut = auth.status === 'signingOut';

  function showQuery(nextQuery: string) {
    Keyboard.dismiss();
    if (nextQuery !== query) {
      list.current?.scrollToOffset({ offset: 0, animated: false });
      setQuery(nextQuery);
    }
  }

  function submitSearch() {
    showQuery(draft.trim().replace(/\s+/g, ' ') || discoveryQuery);
  }

  function clearSearch() {
    setDraft('');
    showQuery(discoveryQuery);
  }

  async function handleSignOut() {
    setSignOutError(undefined);
    try {
      await dispatch(signOut());
    } catch (failure) {
      setSignOutError(failure instanceof Error ? failure.message : 'Sign-out failed. Try again.');
    }
  }

  let emptyContent: ReactNode;
  if (isFetching) {
    emptyContent = (
      <>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.description}>Loading books…</Text>
      </>
    );
  } else if (error) {
    emptyContent = (
      <>
        <Text style={styles.stateTitle}>Couldn’t load books</Text>
        <Text style={styles.description}>
          {'kind' in error ? error.message : 'Open Library could not be reached. Try again.'}
        </Text>
        <ActionButton label="Retry" onPress={() => void refetch()} />
      </>
    );
  } else {
    emptyContent = (
      <>
        <Text style={styles.stateTitle}>No books found</Text>
        <Text style={styles.description}>{isDiscovering ? 'Try a book search.' : 'Try another title or author.'}</Text>
      </>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.accountRow}>
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.title}>ReadList</Text>
            <Text style={styles.description}>Welcome, {auth.user.firstName} {auth.user.lastName}.</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            accessibilityState={{ busy: signingOut, disabled: signingOut }}
            disabled={signingOut}
            onPress={() => void handleSignOut()}
            style={({ pressed }) => [styles.signOut, pressed && styles.pressed]}
          >
            {signingOut ? <ActivityIndicator color={colors.primary} /> : (
              <Text style={styles.buttonText}>Sign out</Text>
            )}
          </Pressable>
        </View>
        {signOutError && <Text accessibilityLiveRegion="polite" style={styles.error}>{signOutError}</Text>}
        <View style={styles.searchRow}>
          <View style={styles.searchField}>
            <TextInput
              accessibilityLabel="Search by title or author"
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={120}
              onChangeText={setDraft}
              onSubmitEditing={submitSearch}
              placeholder="Search by title or author"
              placeholderTextColor={colors.secondaryText}
              returnKeyType="search"
              style={styles.input}
              value={draft}
            />
            {(draft !== '' || !isDiscovering) && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={clearSearch}
                style={styles.iconButton}
              >
                <Feather name="x" size={20} color={colors.secondaryText} />
              </Pressable>
            )}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Search books"
            onPress={submitSearch}
            style={({ pressed }) => [styles.iconButton, styles.searchButton, pressed && styles.pressed]}
          >
            <Feather name="search" size={20} color={colors.onPrimary} />
          </Pressable>
        </View>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          {isDiscovering ? 'Discover books' : 'Search results'}
        </Text>
      </View>
      <FlatList
        ref={list}
        data={currentData ?? emptyBooks}
        keyExtractor={bookKey}
        renderItem={renderBook}
        ItemSeparatorComponent={BookSeparator}
        initialNumToRender={6}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={<View accessibilityLiveRegion="polite" style={styles.state}>{emptyContent}</View>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.md },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  heading: { flex: 1 },
  title: { ...typography.title, color: colors.text },
  description: { ...typography.body, color: colors.secondaryText },
  error: { color: colors.error },
  signOut: {
    minHeight: 48,
    minWidth: 72,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: { color: colors.primary, fontWeight: '700' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  searchField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  input: { flex: 1, minHeight: 48, paddingHorizontal: spacing.md, color: colors.text, fontSize: 16 },
  iconButton: { width: 48, minHeight: 48, justifyContent: 'center', alignItems: 'center' },
  searchButton: { backgroundColor: colors.primary, borderRadius: radius.md },
  pressed: { opacity: 0.75 },
  sectionTitle: { color: colors.text, fontSize: 22, fontWeight: '700' },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  separator: { height: spacing.sm },
  state: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.lg, gap: spacing.sm },
  stateTitle: { ...typography.body, color: colors.text, fontWeight: '700' },
});
