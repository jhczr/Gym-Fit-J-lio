import React from 'react';
import { View, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Borda laranja (ex.: item selecionado). */
  highlight?: boolean;
  /** Se informado, o card vira clicável. */
  onPress?: () => void;
};

export default function Card({ children, style, highlight, onPress }: Props) {
  const cardStyle = [styles.card, highlight && styles.highlight, style];
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={cardStyle}>
        {children}
      </Pressable>
    );
  }
  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 15,
    padding: 14,
  },
  highlight: { borderColor: colors.orange },
});
