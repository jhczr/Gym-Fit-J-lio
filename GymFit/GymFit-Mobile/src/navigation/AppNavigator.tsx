import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { Role } from './tabs';
import withMenu from './withMenu';
import EmBreve from '../components/EmBreve';

import Login from '../screens/Login';
import AlunoInicio from '../screens/AlunoInicio';
import InstrutorInicio from '../screens/InstrutorInicio';
import AlunoProgresso from '../screens/AlunoProgresso';
import AlunoMensagens from '../screens/AlunoMensagens';
import Treino from '../screens/Treino';
import Historico from '../screens/Historico';
import Perfil from '../screens/Perfil';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Abas do instrutor que ainda não têm tela própria.
const placeholder = (titulo: string) => () => <EmBreve titulo={titulo} />;

type MenuScreen = {
  name: keyof RootStackParamList;
  role: Role;
  tab: string; // aba do menu inferior que fica ativa nessa tela
  component: React.ComponentType<any>;
};

// Todas as telas que têm menu inferior, numa lista só.
// Para criar uma tela nova com menu, basta acrescentar uma linha aqui (e a aba em tabs.ts).
const menuScreens: MenuScreen[] = [
  // Aluno
  { name: 'AlunoInicio', role: 'aluno', tab: 'Início', component: AlunoInicio },
  { name: 'Treino', role: 'aluno', tab: 'Treino', component: Treino },
  { name: 'Historico', role: 'aluno', tab: 'Histórico', component: Historico },
  { name: 'AlunoProgresso', role: 'aluno', tab: 'Progresso', component: AlunoProgresso },
  { name: 'AlunoMensagens', role: 'aluno', tab: 'Mensagens', component: AlunoMensagens },
  { name: 'Perfil', role: 'aluno', tab: 'Perfil', component: Perfil },
  // Instrutor
  { name: 'InstrutorInicio', role: 'instrutor', tab: 'Início', component: InstrutorInicio },
  { name: 'InstrutorAlunos', role: 'instrutor', tab: 'Alunos', component: placeholder('Alunos') },
  { name: 'InstrutorTreinos', role: 'instrutor', tab: 'Treinos', component: placeholder('Treinos') },
  { name: 'InstrutorMensagens', role: 'instrutor', tab: 'Mensagens', component: placeholder('Mensagens') },
];

// Criadas uma única vez (fora do render) para não remontar a tela a cada render.
const registered = menuScreens.map((s) => ({ ...s, component: withMenu(s.component, s.role, s.tab) }));

// getId faz o navigate() voltar para a tela já aberta em vez de empilhar outra cópia,
// então trocar de aba várias vezes não enche a pilha.
const unica = () => 'unica';

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Login" component={Login} />
      {registered.map((s) => (
        <Stack.Screen key={s.name} name={s.name} component={s.component} getId={unica} />
      ))}
    </Stack.Navigator>
  );
}
