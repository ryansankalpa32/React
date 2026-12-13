import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { radius, spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  busy?: boolean;
};

export function ActionButton({ label, onPress, busy = false }: ActionButtonProps) {
  const { colors, styles } = useStyles(createStyles);
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || busy) && styles.dimmed]}
    >
      {busy ? <ActivityIndicator color={colors.onPrimary} /> : <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  dimmed: { opacity: 0.75 },
  label: { ...typography.body, color: colors.onPrimary, fontWeight: '700' },
});
