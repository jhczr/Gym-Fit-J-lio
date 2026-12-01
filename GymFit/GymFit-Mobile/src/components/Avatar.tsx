import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

type Props = {
  initials: string;
  size?: number;
  /** Se informado, o avatar vira um botão. */
  onPress?: () => void;
};

export default function Avatar({ initials, size = 33, onPress }: Props) {
  const box = { width: size, height: size, borderRadius: size / 2 };
  const text = <Text style={[styles.text, { fontSize: Math.round(size * 0.3) }]}>{initials}</Text>;

  if (onPress) {
    return (
      <Pressable style={[styles.box, box]} onPress={onPress}>
        {text}
      </Pressable>
    );
  }
  return <View style={[styles.box, box]}>{text}</View>;
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.tabIcon, alignItems: 'center', justifyContent: 'center' },
  text: { color: colors.text, fontWeight: '600' },
});
