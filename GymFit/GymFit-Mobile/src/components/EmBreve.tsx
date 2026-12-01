import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import Card from './Card';
import Screen from './Screen';

/** Tela provisória para abas que ainda não foram construídas. */
export default function EmBreve({ titulo }: { titulo: string }) {
  return (
    <Screen title={titulo}>
      <Card>
        <Text style={styles.text}>Esta tela ainda será desenvolvida.</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.muted, fontSize: 13 },
});
