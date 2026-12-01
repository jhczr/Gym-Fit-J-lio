import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PhoneFrame from './PhoneFrame';
import BottomMenu from './BottomMenu';
import { Role, goToTab } from '../navigation/tabs';

type Props = { role: Role; active: string; children: React.ReactNode };

/** Moldura do celular + conteúdo da tela + menu inferior. Aplicado a todas as telas com menu. */
export default function MenuLayout({ role, active, children }: Props) {
  const navigation = useNavigation();
  return (
    <PhoneFrame>
      <View style={styles.body}>{children}</View>
      <BottomMenu role={role} active={active} onSelect={(label) => goToTab(navigation as any, role, label)} />
    </PhoneFrame>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
});
