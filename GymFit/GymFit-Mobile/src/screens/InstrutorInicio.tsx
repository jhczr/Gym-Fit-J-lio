import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Card from '../components/Card';
import HomeHeader from '../components/HomeHeader';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import StatCard from '../components/StatCard';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'InstrutorInicio'>;

type StudentRowProps = { initials: string; name: string; detail: string; warning?: boolean };

function StudentRow({ initials, name, detail, warning }: StudentRowProps) {
  return (
    <Card style={[styles.studentRow, warning && styles.warningRow]}>
      <Avatar initials={initials} size={32} />
      <View style={styles.studentInfo}>
        <Text style={styles.studentName}>{name}</Text>
        <Text style={[styles.studentDetail, warning && styles.warningText]}>{detail}</Text>
      </View>
      {warning ? <Ionicons name="alert-circle-outline" size={17} color={colors.yellow} /> : null}
    </Card>
  );
}

export default function InstrutorInicio({ navigation }: Props) {
  const [showAll, setShowAll] = useState(false);

  return (
    <Screen>
      <HomeHeader
        initials="PM"
        greeting="Olá, professor Marcos"
        onAvatarPress={() => navigation.navigate('AlunoInicio')}
      />

      <View style={styles.statsRow}>
        <StatCard value="4" label="alunos ativos" />
        <StatCard value="2" label="treinaram hoje" accent={colors.teal} />
      </View>

      <View style={styles.section}>
        <SectionTitle title="Atenção — baixa frequência" />
        <StudentRow initials="MC" name="Marina Costa" detail="Sem treinar há 9 dias" warning />
      </View>

      <View style={styles.section}>
        <SectionTitle
          title="Ativos recentemente"
          action={showAll ? 'Ver menos' : 'Ver todos'}
          onActionPress={() => setShowAll(!showAll)}
        />
        <StudentRow initials="NF" name="Nelson Filho" detail="Treinou hoje" />
        {showAll ? (
          <>
            <View style={styles.rowGap} />
            <StudentRow initials="LA" name="Lucas Alves" detail="Treinou ontem" />
            <View style={styles.rowGap} />
            <StudentRow initials="JS" name="João Silva" detail="Treinou ontem" />
          </>
        ) : null}
      </View>

      <View style={styles.section}>
        <SectionTitle title="Acesso rápido" />
        <Button
          title="Criar ou editar treino"
          icon="add"
          variant="secondary"
          size="sm"
          onPress={() => Alert.alert('Treinos', 'A criação e edição de treinos será integrada pela equipe.')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', gap: 9 },
  section: { marginTop: 22 },
  studentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, paddingHorizontal: 12 },
  warningRow: { borderColor: '#55352B' },
  studentInfo: { flex: 1, marginLeft: 9 },
  studentName: { color: colors.text, fontSize: 12, fontWeight: '600' },
  studentDetail: { color: colors.muted, fontSize: 9, marginTop: 2 },
  warningText: { color: colors.yellow },
  rowGap: { height: 8 },
});
