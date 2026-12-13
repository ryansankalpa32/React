import Feather from '@expo/vector-icons/Feather';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/components/ActionButton';
import { radius, spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

type Props = {
  title: string;
  detail?: string;
  kind?: 'loading' | 'error' | 'empty';
  onRetry?: () => void;
};

export function Feedback({ title, detail, kind = 'empty', onRetry }: Props) {
  const { colors, styles } = useStyles(createStyles);
  return (
    <View accessibilityLiveRegion="polite" style={styles.panel}>
      {kind === 'loading' ? <ActivityIndicator color={colors.primary} /> : (
        <Feather name={kind === 'error' ? 'alert-circle' : 'book-open'} size={24} color={colors.primary} />
      )}
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {detail && <Text style={styles.detail}>{detail}</Text>}
      {onRetry && <ActionButton label="Retry" onPress={onRetry} />}
    </View>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  panel: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.lg, gap: spacing.sm },
  title: { ...typography.body, color: colors.text, fontWeight: '700' },
  detail: { ...typography.body, color: colors.secondaryText },
});
