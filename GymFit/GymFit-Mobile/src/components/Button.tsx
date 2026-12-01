import React from 'react';
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

type Variant = 'primary' | 'secondary' | 'neutral' | 'danger' | 'outlineDanger';
type Size = 'sm' | 'md';
type IconName = React.ComponentProps<typeof Ionicons>['name'];

type Props = {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Cor de fundo, borda e texto de cada variante.
const palette: Record<Variant, { bg: string; border?: string; text: string }> = {
  primary: { bg: colors.orange, text: colors.onOrange },
  secondary: { bg: colors.surfaceAlt, border: colors.border, text: colors.text },
  neutral: { bg: colors.neutral, text: '#FFFFFF' },
  danger: { bg: colors.danger, text: '#FFFFFF' },
  outlineDanger: { bg: colors.surface, border: colors.dangerBorder, text: colors.dangerText },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  style,
}: Props) {
  const p = palette[variant];
  const small = size === 'sm';
  const fontSize = small ? 12 : 13;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={[
        styles.base,
        small ? styles.small : styles.medium,
        { backgroundColor: p.bg },
        p.border ? { borderColor: p.border, borderWidth: 1 } : null,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 16 : 19} color={p.text} /> : null}
      <Text style={[styles.text, { color: p.text, fontSize }, variant === 'primary' && styles.bold]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  small: { height: 36, borderRadius: 11 },
  medium: { height: 48, borderRadius: 12 },
  text: { fontWeight: '600' },
  bold: { fontWeight: '700' },
  disabled: { opacity: 0.55 },
});
