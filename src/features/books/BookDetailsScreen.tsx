import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { ScreenPanel } from '@/components/ScreenPanel';
import { colors, typography } from '@/theme/tokens';

import type { BookRouteParams } from './bookRoutes';

export function BookDetailsScreen() {
  const { bookId } = useLocalSearchParams<Partial<BookRouteParams>>();

  if (typeof bookId !== 'string') {
    return (
      <ScreenPanel title="Book unavailable" safeEdges={['left', 'right', 'bottom']}>
        <Text style={styles.description}>A book ID is required to open this screen.</Text>
      </ScreenPanel>
    );
  }

  return (
    <ScreenPanel title={bookId} safeEdges={['left', 'right', 'bottom']}>
      <Text style={styles.description}>Open Library work ID</Text>
    </ScreenPanel>
  );
}

const styles = StyleSheet.create({
  description: { ...typography.body, color: colors.secondaryText },
});
