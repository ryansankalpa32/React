import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Feedback } from '@/components/Feedback';
import { BookCard } from '@/features/books/BookCard';
import { useAppSelector } from '@/store/hooks';
import { spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

import { FavouritesNotice } from './FavouritesNotice';
import { accountId } from './favouritesStorage';

export function FavouritesScreen() {
  const { styles } = useStyles(createStyles);
  const id = useAppSelector(accountId);
  const favourites = useAppSelector((state) => id === undefined ? undefined : state.favourites[id]);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <FlatList data={favourites?.books ?? []} keyExtractor={(book) => book.id}
        renderItem={({ item }) => <BookCard book={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>Favourites</Text>
          <FavouritesNotice />
        </View>}
        ListEmptyComponent={favourites?.status === 'failed' ? undefined : (
          favourites?.status === 'ready'
            ? <Feedback title="No favourites yet" detail="Save a book from Home or Book Details to find it here." />
            : <Feedback title="Loading favourites…" kind="loading" />
        )} />
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { width: '100%', maxWidth: 720, alignSelf: 'center', padding: spacing.lg },
  header: { gap: spacing.md, marginBottom: spacing.md },
  title: { ...typography.title, color: colors.text },
  separator: { height: spacing.sm },
});
