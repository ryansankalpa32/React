import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { radius, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

export function BookCover({ coverId, large = false }: { coverId?: number; large?: boolean }) {
  const { colors, styles } = useStyles(createStyles);
  const [failed, setFailed] = useState<number>();
  const displayCover = coverId && coverId !== failed;

  return (
    <View accessible={false} style={[styles.cover, large ? styles.large : styles.small]}>
      <Feather name="book-open" size={large ? 36 : 22} color={colors.secondaryText} />
      {displayCover && (
        <Image accessible={false} resizeMode="cover" onError={() => setFailed(coverId)}
          source={{ uri: `https://covers.openlibrary.org/b/id/${coverId}-${large ? 'L' : 'M'}.jpg?default=false` }}
          style={styles.image} />
      )}
    </View>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  cover: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.md,
    backgroundColor: colors.background, overflow: 'hidden' },
  image: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  small: { width: 56, height: 82 },
  large: { width: 126, height: 186 },
});
