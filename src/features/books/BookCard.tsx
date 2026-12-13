import Feather from '@expo/vector-icons/Feather';
import { Link } from 'expo-router';
import { memo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme/tokens';

import { bookDetailsHref } from './bookRoutes';
import type { BookSummary } from './bookSearch';

function BookCover({ coverId }: { coverId?: number }) {
  const [failedCoverId, setFailedCoverId] = useState<number>();

  if (coverId === undefined || coverId === failedCoverId) {
    return (
      <View accessible={false} style={styles.cover}>
        <Feather name="book" size={22} color={colors.secondaryText} />
      </View>
    );
  }

  return (
    <Image
      accessible={false}
      onError={() => setFailedCoverId(coverId)}
      resizeMode="cover"
      source={{ uri: `https://covers.openlibrary.org/b/id/${coverId}-M.jpg?default=false` }}
      style={styles.cover}
    />
  );
}

export const BookCard = memo(function BookCard({ book }: { book: BookSummary }) {
  const author = book.authors.join(', ') || 'Unknown author';

  return (
    <Link href={bookDetailsHref(book.id)} asChild>
      <Pressable
        accessibilityLabel={[book.title, author, book.firstPublished].filter(Boolean).join(', ')}
        accessibilityRole="link"
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <BookCover coverId={book.coverId} />
        <View style={styles.details}>
          <Text numberOfLines={2} style={styles.title}>{book.title}</Text>
          <Text numberOfLines={2} style={styles.metadata}>{author}</Text>
          {book.firstPublished !== undefined && (
            <Text style={styles.metadata}>{book.firstPublished}</Text>
          )}
        </View>
        <Feather name="chevron-right" size={20} color={colors.secondaryText} />
      </Pressable>
    </Link>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
  pressed: { opacity: 0.75 },
  cover: {
    width: 56,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  details: { flex: 1, gap: 2 },
  title: { ...typography.body, color: colors.text, fontWeight: '700' },
  metadata: { fontSize: 14, lineHeight: 20, color: colors.secondaryText },
});
