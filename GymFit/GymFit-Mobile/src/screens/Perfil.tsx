import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Screen from '../components/Screen';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import InfoRow from '../components/InfoRow';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';

export default function Perfil({ navigation }: NativeStackScreenProps<RootStackParamList, 'Perfil'>) {
  const [saindo, setSaindo] = useState(false);

  return (
    <Screen title="Perfil">
      <Card style={styles.cardPerfil}>
        <Avatar initials="NF" size={50} />
        <View>
          <Text style={styles.nome}>Nelson Filho</Text>
          <Text style={styles.desde}>Aluno desde marco de 2026</Text>
        </View>
      </Card>

      <InfoRow label="Instrutor" value="Prof. Marcos" />
      <InfoRow label="Plano" value="Musculacao — 5x semana" />
      <InfoRow label="E-mail" value="nelson.alves@email.com" />

      <Button
        title={saindo ? 'Saindo...' : 'Sair'}
        variant="outlineDanger"
        style={styles.sair}
        onPress={() => {
          setSaindo(true);
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  cardPerfil: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, marginBottom: 12 },
  nome: { color: colors.text, fontSize: 16, fontWeight: '600' },
  desde: { color: colors.muted, fontSize: 12, marginTop: 2 },
  sair: { marginTop: 14 },
});
