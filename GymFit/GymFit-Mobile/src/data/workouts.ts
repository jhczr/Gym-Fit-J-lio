export type Exercise = { name: string; sets: string; reps: string; load: string };

export type Workout = {
  id: number;
  name: string;
  exercises: string;
  duration: string;
  items: Exercise[];
};

export const workouts: Workout[] = [
  {
    id: 1,
    name: 'Peito e Tríceps',
    exercises: '6 exercícios',
    duration: 'cerca de 50 min',
    items: [
      { name: 'Supino reto', sets: '4 séries', reps: '10-12 reps', load: '40 kg' },
      { name: 'Crucifixo', sets: '3 séries', reps: '12 reps', load: '14 kg' },
      { name: 'Supino inclinado', sets: '3 séries', reps: '10 reps', load: '30 kg' },
      { name: 'Tríceps corda', sets: '4 séries', reps: '12 reps', load: '25 kg' },
      { name: 'Tríceps testa', sets: '3 séries', reps: '12 reps', load: '15 kg' },
      { name: 'Tríceps unilateral', sets: '3 séries', reps: '12 reps', load: '8 kg' },
    ],
  },
  {
    id: 2,
    name: 'Costas e Bíceps',
    exercises: '7 exercícios',
    duration: 'cerca de 55 min',
    items: [
      { name: 'Puxada frontal', sets: '4 séries', reps: '12 reps', load: '35 kg' },
      { name: 'Remada baixa', sets: '3 séries', reps: '12 reps', load: '30 kg' },
      { name: 'Remada curvada', sets: '3 séries', reps: '10 reps', load: '20 kg' },
      { name: 'Pulldown', sets: '3 séries', reps: '12 reps', load: '20 kg' },
      { name: 'Rosca direta', sets: '3 séries', reps: '12 reps', load: '12 kg' },
      { name: 'Rosca alternada', sets: '3 séries', reps: '10 reps', load: '8 kg' },
      { name: 'Rosca martelo', sets: '3 séries', reps: '12 reps', load: '8 kg' },
    ],
  },
  {
    id: 3,
    name: 'Quadríceps',
    exercises: '5 exercícios',
    duration: 'cerca de 45 min',
    items: [
      { name: 'Cadeira extensora', sets: '4 séries', reps: '12 reps', load: '30 kg' },
      { name: 'Agachamento livre', sets: '4 séries', reps: '10 reps', load: '20 kg' },
      { name: 'Leg press', sets: '3 séries', reps: '12 reps', load: '80 kg' },
      { name: 'Agachamento búlgaro', sets: '3 séries', reps: '10 reps', load: '8 kg' },
      { name: 'Cadeira extensora unilateral', sets: '3 séries', reps: '12 reps', load: '15 kg' },
    ],
  },
  {
    id: 4,
    name: 'Glúteos',
    exercises: '6 exercícios',
    duration: 'cerca de 50 min',
    items: [
      { name: 'Elevação pélvica', sets: '4 séries', reps: '12 reps', load: '40 kg' },
      { name: 'Cadeira abdutora', sets: '4 séries', reps: '15 reps', load: '35 kg' },
      { name: 'Coice na polia', sets: '3 séries', reps: '12 reps', load: '10 kg' },
      { name: 'Agachamento sumô', sets: '3 séries', reps: '12 reps', load: '20 kg' },
      { name: 'Stiff', sets: '3 séries', reps: '12 reps', load: '20 kg' },
      { name: 'Glúteo no aparelho', sets: '3 séries', reps: '12 reps', load: '20 kg' },
    ],
  },
];
