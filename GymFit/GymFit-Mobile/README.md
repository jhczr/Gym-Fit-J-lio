# GymmApp — projeto unificado (TelasMobile)

União dos quatro projetos Expo (Caylanne, Felipe, Julio e Nelson) em um único app,
com uma navegação só (React Navigation, native stack). Expo SDK 58.

## Como rodar

```bash
npm install
npx expo start          # celular (Expo Go) — QR Code
npx expo start --web    # navegador
npm run typecheck       # checagem de tipos
```

> O backend (Express + SQLite) está na pasta `backend/` — veja `backend/README.md`.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/screens/` | Todas as telas: `Login`, `AlunoInicio`, `Treino`, `Historico`, `AlunoProgresso`, `AlunoMensagens`, `Perfil`, `InstrutorInicio` |
| `src/components/` | Componentes reaproveitados: `Card`, `Button`, `Avatar`, `BottomMenu`, `Screen`, `PhoneFrame`, `SectionTitle`, `StatCard`, `WeekFrequency`, `HomeHeader`, `InfoRow`, `WorkoutModal`, `MessageBubble`, `MessageInput`, `EmBreve`, `MenuLayout` |
| `src/theme/` | Paleta e medidas únicas (`colors`, `layout`) |
| `src/data/` | Dados de demonstração (`mock.ts`, `workouts.ts`) |
| `src/hooks/` | `useWorkoutSession` (cronômetro, exercícios, resumo do treino) |
| `src/navigation/` | Rotas, abas do menu (`tabs.ts`) e `withMenu` |
| `src/utils/` | `validate.js` (validação do Login) |

## Como as telas se ligam

```
Login ──(entrar)──▶ AlunoInicio ◀──avatar NA / PM──▶ InstrutorInicio
                       │                                   │
   menu do aluno: Início · Treino · Histórico ·     menu do instrutor: Início · Alunos ·
   Progresso · Mensagens · Perfil                   Treinos · Mensagens · Perfil(→aluno)
                       │
              Perfil ──(Sair)──▶ Login
```

- `src/navigation/tabs.ts`: **única fonte** das abas (texto, ícone e rota) dos dois menus.
- `src/navigation/AppNavigator.tsx`: lista `menuScreens` com todas as telas que têm menu; `withMenu` coloca
  `PhoneFrame` + `BottomMenu` em volta de cada uma. As telas não importam mais o menu nem a moldura.
- Nova tela com menu = uma linha em `menuScreens` + (se for aba nova) uma linha em `tabs.ts`.
- Abas **Alunos / Treinos / Mensagens** do instrutor e **Treino** do aluno usam `EmBreve` até serem feitas.

## Pendências

- Telas reais das abas do instrutor (Alunos, Treinos, Mensagens) e da aba Treino do aluno.
- `Perfil` do instrutor segue como atalho de demonstração para o aluno.
- Rodar `npm install && npm run typecheck` (a refatoração foi validada só por sintaxe/imports).
