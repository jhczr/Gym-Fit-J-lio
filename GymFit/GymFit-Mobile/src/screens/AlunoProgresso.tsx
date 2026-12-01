import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../components/Card';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import StatCard from '../components/StatCard';
import WeekFrequency from '../components/WeekFrequency';
import { progressStats, weekFrequency } from '../data/mock';
import { colors } from '../theme';

export default function AlunoProgresso() {
  return (
    <Screen title="Progresso">
      <View style={styles.statsRow}>
        <StatCard value={progressStats.workoutsInMonth} label="treinos no mês" />
        <StatCard value={progressStats.streakDays} label="dias seguidos" accent={colors.orange} />
      </View>

      <View style={styles.section}>
        <SectionTitle title="Frequência semanal" />
        <WeekFrequency days={weekFrequency} />
      </View>

      <View style={styles.section}>
        <SectionTitle title="Tempo médio por treino" />
        <Card style={styles.avgCard}>
          <Text style={styles.avgValue}>{progressStats.averageMinutes} min</Text>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', gap: 9 },
  section: { marginTop: 22 },
  avgCard: { paddingVertical: 18, paddingHorizontal: 16 },
  avgValue: { color: colors.text, fontSize: 22, fontWeight: '700' },
});
