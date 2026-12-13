import Feather from '@expo/vector-icons/Feather';
import { Link } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FavouriteButton } from '@/features/favourites/FavouriteButton';
import { radius, spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

import { BookCover } from './BookCover';
import { bookDetailsHref } from './bookRoutes';
import type { BookSummary } from './bookSearch';

export const BookCard = memo(function BookCard({ book }: { book: BookSummary }) {
  const { colors, styles } = useStyles(createStyles);
  const author = book.authors.join(', ') || 'Unknown author';

  return (
    <View style={styles.card}>
      <Link href={bookDetailsHref(book.id)} asChild>
        <Pressable
          accessibilityLabel={[book.title, author, book.firstPublished].filter(Boolean).join(', ')}
          accessibilityRole="link"
          style={styles.link}
        >
          {({ pressed }) => (
            <View style={[styles.row, pressed && styles.pressed]}>
              <BookCover coverId={book.coverId} />
              <View style={styles.details}>
                <Text numberOfLines={2} style={styles.title}>{book.title}</Text>
                <Text numberOfLines={2} style={styles.metadata}>{author}</Text>
                {book.firstPublished !== undefined && (
                  <Text style={styles.metadata}>{book.firstPublished}</Text>
                )}
              </View>
              <Feather name="chevron-right" size={20} color={colors.secondaryText} />
            </View>
          )}
        </Pressable>
      </Link>
      <FavouriteButton book={book} />
    </View>
  );
});

const createStyles = (colors: Palette) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  link: { flex: 1, minWidth: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  pressed: { opacity: 0.75 },
  details: { flex: 1, gap: 2 },
  title: { ...typography.body, color: colors.text, fontWeight: '700' },
  metadata: { fontSize: 14, lineHeight: 20, color: colors.secondaryText },
});
