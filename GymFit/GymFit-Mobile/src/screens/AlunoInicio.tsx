import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Button from '../components/Button';
import Card from '../components/Card';
import HomeHeader from '../components/HomeHeader';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import WeekFrequency from '../components/WeekFrequency';
import WorkoutModal from '../components/WorkoutModal';
import useWorkoutSession from '../hooks/useWorkoutSession';
import { lastWorkout } from '../data/mock';
import { workouts } from '../data/workouts';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AlunoInicio'>;

export default function AlunoInicio({ navigation }: Props) {
  const session = useWorkoutSession();
  const busy = session.status !== 'idle';

  const buttonLabel = (id: number) => {
    if (!busy) return 'Iniciar treino';
    return session.activeWorkout?.id === id ? 'Treino em andamento' : 'Outro treino em andamento';
  };

  return (
    <>
      <Screen>
        <HomeHeader
          initials="NA"
          greeting="Olá, Caylanne!"
          onAvatarPress={() => navigation.navigate('InstrutorInicio')}
        />

        <View style={styles.section}>
          <SectionTitle title="Treinos disponíveis" />
          {workouts.map((workout) => (
            <Card key={workout.id} style={styles.workoutCard}>
              <Text style={styles.eyebrow}>Treino disponível</Text>
              <Text style={styles.workoutName}>{workout.name}</Text>
              <Text style={styles.subtitle}>
                {workout.exercises}, {workout.duration}
              </Text>
              <Button
                title={buttonLabel(workout.id)}
                size="sm"
                disabled={busy}
                onPress={() => session.start(workout)}
                style={styles.startButton}
              />
            </Card>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle
            title="Frequência recente"
            action="Ver tudo"
            onActionPress={() => Alert.alert('Frequência', 'Histórico de frequência demonstrativo.')}
          />
          <WeekFrequency days={session.week} />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Último treino" />
          <Card style={styles.lastWorkout}>
            <View>
              <Text style={styles.lastTitle}>{lastWorkout.name}</Text>
              <Text style={styles.subtitle}>{lastWorkout.detail}</Text>
            </View>
            <Ionicons name="checkmark" size={17} color={colors.teal} />
          </Card>
        </View>
      </Screen>

      <WorkoutModal session={session} />
    </>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 14 },
  workoutCard: { backgroundColor: colors.surfaceAlt, padding: 13, marginBottom: 12 },
  eyebrow: { color: colors.muted, fontSize: 10 },
  workoutName: { color: colors.text, fontSize: 16, fontWeight: '600', marginTop: 5 },
  subtitle: { color: colors.muted, fontSize: 10, marginTop: 4 },
  startButton: { marginTop: 11 },
  lastWorkout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lastTitle: { color: colors.text, fontSize: 13, fontWeight: '600' },
});
