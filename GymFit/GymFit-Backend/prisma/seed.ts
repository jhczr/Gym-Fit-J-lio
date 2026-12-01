// Popula o banco com dados de teste:  npm run seed
// (limpa as tabelas e recria tudo, com ids começando em 1)
import { prisma } from '../lib/prisma';
import { hashSenha } from '../lib/senha';

const diasAtras = (n: number, hora = 18) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hora, 0, 0, 0);
  return d;
};

async function main() {
  await prisma.$executeRawUnsafe('TRUNCATE TABLE historico, usuarios RESTART IDENTITY CASCADE');

  const senha = hashSenha('123456');

  const marcos = await prisma.usuario.create({
    data: { nome: 'Prof. Marcos', email: 'marcos@gymfit.com', senha_hash: senha, perfil: 'instrutor' },
  });
  const nelson = await prisma.usuario.create({
    data: { nome: 'Nelson Filho', email: 'nelson.alves@email.com', senha_hash: senha, plano: 'Musculação — 5x semana', instrutor_id: marcos.id },
  });

  await prisma.historico.createMany({
    data: [
      { aluno_id: nelson.id, nome_treino: 'Costas e Bíceps', data: diasAtras(1), duracao_min: 48, exercicios_feitos: 5, exercicios_total: 5 },
      { aluno_id: nelson.id, nome_treino: 'Pernas', data: diasAtras(3), duracao_min: 55, exercicios_feitos: 4, exercicios_total: 5 },
      { aluno_id: nelson.id, nome_treino: 'Costas e Bíceps', data: diasAtras(5), duracao_min: 46, exercicios_feitos: 5, exercicios_total: 5 },
      { aluno_id: nelson.id, nome_treino: 'Peito e Tríceps', data: diasAtras(7), duracao_min: 50, exercicios_feitos: 6, exercicios_total: 6 },
    ],
  });

  console.log('Banco populado: usuários 1 (Prof. Marcos) e 2 (Nelson Filho), 4 registros de histórico.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
