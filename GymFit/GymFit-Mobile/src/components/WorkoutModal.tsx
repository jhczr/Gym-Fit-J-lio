import React from 'react';
import { View, Text, Modal, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import Button from './Button';
import { WorkoutSession, formatTime } from '../hooks/useWorkoutSession';

type Props = { session: WorkoutSession };

/** Pop-up único: resumo final OU treino em andamento (cronômetro + exercícios). */
export default function WorkoutModal({ session }: Props) {
  const { activeWorkout, summary } = session;

  return (
    <Modal
      visible={!!activeWorkout || !!summary}
      transparent
      animationType="slide"
      onRequestClose={() => {}}
    >
      <View style={styles.overlay}>
        {summary ? <Summary session={session} /> : <InProgress session={session} />}
      </View>
    </Modal>
  );
}

function Summary({ session }: Props) {
  const { summary, closeSummary } = session;
  if (!summary) return null;

  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name="checkmark-circle" size={25} color={colors.teal} />
      </View>
      <Text style={styles.label}>TREINO CONCLUÍDO</Text>
      <Text style={styles.workoutName}>{summary.name}</Text>
      <Text style={styles.summaryText}>
        Exercícios realizados: {summary.done}/{summary.total}
      </Text>
      <Text style={styles.summaryText}>Tempo total: {summary.time}</Text>
      <Text style={styles.summaryNote}>Seu dia foi marcado como concluído na frequência semanal.</Text>
      <Button title="Fechar" onPress={closeSummary} style={styles.summaryButton} />
    </View>
  );
}

function InProgress({ session }: Props) {
  const {
    activeWorkout, status, elapsed, completed, confirmingFinish,
    toggleExercise, pause, resume, askFinish, cancelFinish, confirmFinish,
  } = session;
  if (!activeWorkout) return null;

  const running = status === 'running';

  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name="barbell" size={25} color={colors.orange} />
      </View>
      <Text style={styles.label}>TREINO EM ANDAMENTO</Text>
      <Text style={styles.workoutName}>{activeWorkout.name}</Text>

      {/* CRONÔMETRO */}
      <View style={styles.timerContainer}>
        <Text style={styles.timer}>{formatTime(elapsed)}</Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, { backgroundColor: running ? colors.teal : colors.orange }]} />
          <Text style={styles.timerStatus}>{running ? 'Treino em andamento' : 'Treino pausado'}</Text>
        </View>
      </View>

      {/* PROGRESSO DOS EXERCÍCIOS */}
      <View style={styles.exerciseHeader}>
        <Text style={styles.exerciseHeaderText}>SEUS EXERCÍCIOS</Text>
        <Text style={styles.exerciseCount}>
          {completed.length}/{activeWorkout.items.length}
        </Text>
      </View>

      <ScrollView style={styles.exerciseList} showsVerticalScrollIndicator={false}>
        {activeWorkout.items.map((exercise, index) => {
          const done = completed.includes(index);
          return (
            <Pressable
              key={index}
              style={[styles.exerciseItem, done && styles.exerciseCompleted]}
              onPress={() => toggleExercise(index)}
            >
              <View style={[styles.exerciseCheck, done && styles.exerciseCheckDone]}>
                {done && <Ionicons name="checkmark" size={17} color={colors.onOrange} />}
              </View>
              <View style={styles.exerciseInfo}>
                <Text style={[styles.exerciseName, done && styles.exerciseNameDone]}>{exercise.name}</Text>
                <Text style={styles.exerciseDetails}>
                  {exercise.sets} • {exercise.reps}
                </Text>
                <Text style={styles.exerciseLoad}>Carga: {exercise.load}</Text>
              </View>
              <Ionicons name="barbell-outline" size={19} color={colors.muted} />
            </Pressable>
          );
        })}
      </ScrollView>

      {running ? (
        <Button title="Pausar treino" icon="pause" variant="neutral" onPress={pause} style={styles.full} />
      ) : (
        <Button title="Retomar treino" icon="play" onPress={resume} style={styles.full} />
      )}
      <Button
        title="Finalizar treino"
        icon="checkmark-circle-outline"
        variant="danger"
        onPress={askFinish}
        style={[styles.full, styles.gapTop]}
      />

      {/* CONFIRMAÇÃO DE FINALIZAÇÃO */}
      {confirmingFinish && (
        <View style={styles.confirmOverlay}>
          <Text style={styles.confirmTitle}>Finalizar treino?</Text>
          <Text style={styles.confirmText}>
            Deseja realmente finalizar o treino e registrar este dia como concluído?
          </Text>
          <Button title="Continuar treinando" onPress={cancelFinish} style={styles.full} />
          <Button title="Finalizar" variant="danger" onPress={confirmFinish} style={styles.full} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '90%',
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    alignItems: 'center',
  },
  icon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#34302E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  label: { color: colors.orange, fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  workoutName: { color: colors.text, fontSize: 20, fontWeight: '700', marginTop: 12, textAlign: 'center' },

  timerContainer: { alignItems: 'center', marginVertical: 30 },
  timer: { color: colors.text, fontSize: 42, fontWeight: '700', fontVariant: ['tabular-nums'] },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 7 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  timerStatus: { color: colors.muted, fontSize: 12 },

  exerciseHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 12,
  },
  exerciseHeaderText: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  exerciseCount: { color: colors.orange, fontSize: 11, fontWeight: '700' },
  exerciseList: { width: '100%', maxHeight: 280, flexShrink: 1 },
  exerciseItem: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 13,
    padding: 12,
    marginBottom: 9,
    gap: 11,
  },
  exerciseCompleted: { borderWidth: 1, borderColor: colors.teal, opacity: 0.75 },
  exerciseCheck: {
    width: 25,
    height: 25,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseCheckDone: { backgroundColor: colors.teal, borderColor: colors.teal },
  exerciseInfo: { flex: 1 },
  exerciseName: { color: colors.text, fontSize: 13, fontWeight: '600' },
  exerciseNameDone: { textDecorationLine: 'line-through', color: colors.muted },
  exerciseDetails: { color: colors.muted, fontSize: 10, marginTop: 4 },
  exerciseLoad: { color: colors.teal, fontSize: 10, marginTop: 3 },

  full: { width: '100%' },
  gapTop: { marginTop: 12 },

  confirmOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  confirmTitle: { color: colors.text, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  confirmText: { color: colors.muted, fontSize: 13, textAlign: 'center', marginBottom: 8 },

  summaryText: { color: colors.text, fontSize: 14, marginTop: 10 },
  summaryNote: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 14 },
  summaryButton: { marginTop: 22, width: '100%' },
});
