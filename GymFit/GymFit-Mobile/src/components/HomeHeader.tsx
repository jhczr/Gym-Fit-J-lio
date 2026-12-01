import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import Avatar from './Avatar';

type Props = {
  initials: string;
  greeting: string;
  onAvatarPress?: () => void;
};

/** Data de hoje + avatar + saudação. Usado nas telas "Início" do aluno e do instrutor. */
export default function HomeHeader({ initials, greeting, onAvatarPress }: Props) {
  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.date}>{today}</Text>
        <Avatar initials={initials} onPress={onAvatarPress} />
      </View>
      <Text style={styles.greeting}>{greeting}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  date: { color: colors.muted, fontSize: 11 },
  greeting: { color: colors.text, fontSize: 17, fontWeight: '600', marginTop: 14, marginBottom: 13 },
});
