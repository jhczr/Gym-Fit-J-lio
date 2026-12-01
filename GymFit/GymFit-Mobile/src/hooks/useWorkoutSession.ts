import { useEffect, useState } from 'react';
import { DayFrequency, weekFrequency } from '../data/mock';
import { Workout } from '../data/workouts';

export type WorkoutStatus = 'idle' | 'running' | 'paused';
export type WorkoutSummary = { name: string; done: number; total: number; time: string };

// Formata o cronômetro em HH:MM:SS
export function formatTime(milliseconds: number) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

/** Estado e ações de um treino em andamento (cronômetro, exercícios, resumo, frequência da semana). */
export default function useWorkoutSession() {
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [status, setStatus] = useState<WorkoutStatus>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [completed, setCompleted] = useState<number[]>([]);
  const [week, setWeek] = useState<DayFrequency[]>(weekFrequency);
  const [confirmingFinish, setConfirmingFinish] = useState(false);
  const [summary, setSummary] = useState<WorkoutSummary | null>(null);

  // Atualiza o relógio enquanto o treino estiver ativo
  useEffect(() => {
    if (status !== 'running') return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [status]);

  // Tempo total, descontando as pausas
  const currentElapsed = elapsedMs + (status === 'running' && startedAt ? now - startedAt : 0);

  // Iniciar treino: abre o pop-up e já inicia o cronômetro
  function start(workout: Workout) {
    setActiveWorkout(workout);
    setCompleted([]);
    setElapsedMs(0);
    setStartedAt(Date.now());
    setNow(Date.now());
    setStatus('running');
  }

  // Marca ou desmarca um exercício como concluído
  function toggleExercise(index: number) {
    setCompleted((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  }

  function pause() {
    setElapsedMs(currentElapsed);
    setStartedAt(null);
    setStatus('paused');
  }

  function resume() {
    setStartedAt(Date.now());
    setNow(Date.now());
    setStatus('running');
  }

  // Confirma: registra o dia, guarda o resumo e encerra o treino
  function confirmFinish() {
    if (!activeWorkout) return;

    // Marca o dia atual na semana (segunda a domingo)
    const today = new Date().getDay();
    const weekIndex = today === 0 ? 6 : today - 1;
    setWeek((prev) => prev.map((item, i) => (i === weekIndex ? { ...item, done: true } : item)));

    setSummary({
      name: activeWorkout.name,
      done: completed.length,
      total: activeWorkout.items.length,
      time: formatTime(currentElapsed),
    });

    setConfirmingFinish(false);
    setStatus('idle');
    setActiveWorkout(null);
    setElapsedMs(0);
    setStartedAt(null);
    setCompleted([]);
  }

  return {
    activeWorkout,
    status,
    elapsed: currentElapsed,
    completed,
    week,
    summary,
    confirmingFinish,
    start,
    toggleExercise,
    pause,
    resume,
    askFinish: () => setConfirmingFinish(true),
    cancelFinish: () => setConfirmingFinish(false),
    confirmFinish,
    closeSummary: () => setSummary(null),
  };
}

export type WorkoutSession = ReturnType<typeof useWorkoutSession>;
