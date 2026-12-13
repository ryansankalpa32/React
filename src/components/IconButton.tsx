import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet } from 'react-native';

import { radius, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

type Props = {
  icon: React.ComponentProps<typeof Feather>['name'];
  label: string;
  onPress: () => void;
  disabled?: boolean;
  selected?: boolean;
};

export function IconButton({ icon, label, onPress, disabled, selected }: Props) {
  const { colors, styles } = useStyles(createStyles);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ disabled, selected }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [styles.button, selected && styles.selected, (pressed || disabled) && styles.dimmed]}>
      <Feather name={icon} size={22} color={selected ? colors.onPrimary : colors.primary} />
    </Pressable>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  button: { minWidth: 48, minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: radius.md },
  selected: { backgroundColor: colors.primary },
  dimmed: { opacity: 0.65 },
});
