import React from 'react';
import { ScrollView, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors } from '../theme';

type Props = {
  /** Título grande no topo (as telas "Início" usam o HomeHeader no lugar). */
  title?: string;
  children?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
};

/** Corpo padrão das telas: rolagem + margens iguais em todo o app. */
export default function Screen({ title, children, contentStyle }: Props) {
  return (
    <ScrollView
      contentContainerStyle={[styles.content, contentStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 22, flexGrow: 1 },
  title: { color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: 16 },
});
