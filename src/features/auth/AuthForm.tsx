import Feather from '@expo/vector-icons/Feather';
import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { useController, type FieldValues, type UseControllerProps } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';

import { radius, spacing, typography, type Palette } from '@/theme/tokens';
import { useStyles } from '@/theme/usePalette';

type AuthFormProps = { title: string; description?: string; children: ReactNode };

export function AuthForm({ title, description, children }: AuthFormProps) {
  const { colors, styles } = useStyles(createStyles);
  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.panel}>
            <View style={styles.emblem} accessible={false}>
              <Feather name="book-open" size={26} color={colors.primary} />
            </View>
            <Text accessibilityRole="header" style={styles.title}>{title}</Text>
            {description && <Text style={styles.description}>{description}</Text>}
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type AuthFieldProps<T extends FieldValues> = Pick<UseControllerProps<T>, 'name' | 'control'> & {
  label: string;
} & Pick<TextInputProps, 'autoCapitalize' | 'autoComplete' | 'editable' | 'keyboardType' | 'secureTextEntry'>;

export function AuthField<T extends FieldValues>({ label, name, control, ...inputProps }: AuthFieldProps<T>) {
  const { styles } = useStyles(createStyles);
  const {
    field: { ref: inputRef, onBlur, onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize="none"
        autoCorrect={false}
        {...inputProps}
        ref={inputRef}
        onBlur={onBlur}
        onChangeText={onChange}
        value={value}
        style={[styles.input, invalid && styles.invalidInput]}
      />
      <AuthError message={error?.message} />
    </View>
  );
}

export function AuthError({ message }: { message?: string | null }) {
  const { styles } = useStyles(createStyles);
  return message ? (
    <Text accessibilityLiveRegion="polite" style={styles.error}>{message}</Text>
  ) : null;
}

type AuthLinkProps = { href: Href; label: string; disabled: boolean; dismissTo?: boolean };

export function AuthLink({ href, label, disabled, dismissTo }: AuthLinkProps) {
  const { styles } = useStyles(createStyles);
  return (
    <Link href={href} dismissTo={dismissTo} asChild>
      <Pressable accessibilityRole="link" accessibilityState={{ disabled }} disabled={disabled} style={styles.link}>
        <Text style={styles.linkLabel}>{label}</Text>
      </Pressable>
    </Link>
  );
}

export function AuthNotice({ children }: { children: ReactNode }) {
  const { styles } = useStyles(createStyles);
  return <Text accessibilityLiveRegion="polite" style={styles.notice}>{children}</Text>;
}

const createStyles = (colors: Palette) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  panel: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: { ...typography.title, color: colors.text },
  emblem: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
  },
  notice: { ...typography.body, color: colors.primary },
  description: { ...typography.body, color: colors.secondaryText },
  field: { gap: spacing.sm },
  label: { color: colors.text, fontWeight: '600' },
  input: {
    ...typography.body,
    minHeight: 48,
    color: colors.text,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  invalidInput: { borderColor: colors.error },
  error: { color: colors.error },
  link: { minHeight: 48, justifyContent: 'center', alignItems: 'center' },
  linkLabel: { ...typography.body, color: colors.primary, textDecorationLine: 'underline' },
});
