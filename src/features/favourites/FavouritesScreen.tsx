import { StyleSheet, Text } from 'react-native';

import { ScreenPanel } from '@/components/ScreenPanel';
import { SampleBookButton } from '@/features/books/SampleBookButton';
import { colors, typography } from '@/theme/tokens';

export function FavouritesScreen() {
  return (
    <ScreenPanel title="Favourites">
      <Text style={styles.description}>Saved books will appear here.</Text>
      <SampleBookButton />
    </ScreenPanel>
  );
}

const styles = StyleSheet.create({
  description: { ...typography.body, color: colors.secondaryText },
});
