import { Router } from 'express';
import { prisma } from '../../lib/prisma';
import { campos, exigir, idDe, idOpcional } from '../../lib/validacoes';

const router = Router();

// GET: lista os treinos (pode filtrar pelo aluno).
router.get('/', async (req, res) => {
  const aluno_id = idOpcional(req.query.aluno_id);
  const treinos = await prisma.historico.findMany({
    where: { aluno_id },
    orderBy: { data: 'desc' },
  });
  res.json(treinos);
});

// POST: cadastra um treino.
router.post('/', async (req, res) => {
  exigir(req.body, ['aluno_id', 'nome_treino', 'duracao_min']);
  const treino = await prisma.historico.create({
    data: {
      aluno_id: req.body.aluno_id,
      nome_treino: req.body.nome_treino,
      duracao_min: req.body.duracao_min,
      exercicios_feitos: req.body.exercicios_feitos,
      exercicios_total: req.body.exercicios_total,
    },
  });
  res.status(201).json(treino);
});

// PATCH: atualiza os campos enviados.
router.patch('/:id', async (req, res) => {
  const id = idDe(req.params.id);
  const data = campos(req.body, ['nome_treino', 'duracao_min', 'exercicios_feitos', 'exercicios_total']);
  const treino = await prisma.historico.update({ where: { id }, data });
  res.json(treino);
});

// DELETE: exclui um treino pelo ID.
router.delete('/:id', async (req, res) => {
  const id = idDe(req.params.id);
  await prisma.historico.delete({ where: { id } });
  res.status(204).end();
});

export default router;
