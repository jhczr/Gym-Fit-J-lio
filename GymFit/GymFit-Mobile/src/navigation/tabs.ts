import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import type { RootStackParamList } from './types';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
type TabDef = { label: string; icon: IconName; route: keyof RootStackParamList };

export type Role = 'aluno' | 'instrutor';

// Única fonte de verdade do menu inferior: texto, ícone e para qual rota cada aba leva.
export const studentTabs = [
  { label: 'Início', icon: 'home', route: 'AlunoInicio' },
  { label: 'Treino', icon: 'barbell', route: 'Treino' },
  { label: 'Histórico', icon: 'time', route: 'Historico' },
  { label: 'Progresso', icon: 'stats-chart', route: 'AlunoProgresso' },
  { label: 'Mensagens', icon: 'chatbubble', route: 'AlunoMensagens' },
  { label: 'Perfil', icon: 'person', route: 'Perfil' },
] as const satisfies readonly TabDef[];

export const instructorTabs = [
  { label: 'Início', icon: 'home', route: 'InstrutorInicio' },
  { label: 'Alunos', icon: 'people', route: 'InstrutorAlunos' },
  { label: 'Treinos', icon: 'barbell', route: 'InstrutorTreinos' },
  { label: 'Mensagens', icon: 'chatbubble', route: 'InstrutorMensagens' },
  // Ainda não existe perfil do instrutor: segue como atalho de demonstração para o aluno.
  { label: 'Perfil', icon: 'person', route: 'AlunoInicio' },
] as const satisfies readonly TabDef[];

export type StudentTab = (typeof studentTabs)[number]['label'];
export type InstructorTab = (typeof instructorTabs)[number]['label'];
export type TabLabel = StudentTab | InstructorTab;

export const tabsByRole: Record<Role, readonly TabDef[]> = {
  aluno: studentTabs,
  instrutor: instructorTabs,
};

// `navigation` é tipado de forma frouxa para servir a qualquer tela.
export function goToTab(navigation: { navigate: (route: any) => void }, role: Role, label: string) {
  const tab = tabsByRole[role].find((t) => t.label === label);
  if (tab) navigation.navigate(tab.route);
}
