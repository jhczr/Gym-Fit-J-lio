# GymFit — Backend

API independente do aplicativo mobile: Express 5, TypeScript, Prisma 7 e PostgreSQL.

## Executar no Windows (PowerShell)

Use Node.js compatível com Prisma 7 (por exemplo, Node 22.12 ou superior da série 22). Abra esta pasta no VS Code.

```powershell
npm ci
Copy-Item .env.example .env
```

Edite `.env` com a conexão PostgreSQL original (se já utilizava o projeto, copie o `.env` original em vez do exemplo). Não envie esse arquivo ao GitHub. Com Docker, a configuração de exemplo usa usuário e senha `postgres`; execute `docker compose up -d` apenas se optar por um banco Docker.

```powershell
npx prisma generate
npx prisma migrate status
npm run typecheck
npm run dev
```

Para banco novo, crie o banco `gymfit` e aplique as migrations existentes com `npx prisma migrate deploy` antes de iniciar. Não é necessário recriar o schema ou aplicar migrations por causa da reorganização.

A API responde em http://localhost:3000. A rota `/` verifica se o servidor está ativo, mas não verifica o banco.

## Endpoints

| Método | Rota | Função | Sucesso |
|---|---|---|---|
| GET | `/historico?aluno_id=2` | Lista treinos, filtro opcional | 200 |
| POST | `/historico` | Cadastra treino | 201 |
| PATCH | `/historico/:id` | Atualiza treino | 200 |
| DELETE | `/historico/:id` | Exclui treino | 204 |
| GET | `/perfil/:id` | Consulta perfil sem senha | 200 |
| POST | `/perfil` | Cadastra perfil de aluno | 201 |
| PATCH | `/perfil/:id` | Atualiza nome, e-mail ou plano | 200 |
| DELETE | `/perfil/:id` | Exclui perfil | 204 |

## Postman

Importe `postman/GymFit.postman_collection.json`. Confira `baseUrl` (porta 3000) e o ID do aluno existente no banco; a collection original usa dados de exemplo. Execute os testes na ordem e use os IDs dos registros criados para atualizar/excluir. A exclusão de um usuário também pode excluir seu histórico por cascata.

**Atenção:** `npm run seed` apaga todos os usuários e históricos antes de inserir dados de teste. Use somente em um banco descartável, nunca para simplesmente iniciar a API.

## Organização

- `app/routes/`: oito endpoints CRUD, separados por histórico e perfil.
- `app/app.ts`: configuração do Express e registro das rotas.
- `app/server.ts`: inicialização do servidor.
- `lib/prisma.ts`: conexão com PostgreSQL.
- `lib/validacoes.ts`: campos obrigatórios, IDs e campos permitidos.
- `lib/erros.ts`: erros HTTP e tratamento centralizado.
- `lib/senha.ts`: hash de senha e omissão do hash nas respostas.
- `prisma/`: schema, migrations e seed.
- `generated/`: cliente gerado localmente (não incluído no ZIP).
- `postman/`: collection original com oito requisições.

Projeto acadêmico sem integração mobile nem autenticação/autorização das rotas; não indicado para publicação como API de produção.
