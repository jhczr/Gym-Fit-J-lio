import { Router } from 'express';
import { prisma } from '../../lib/prisma';
import { campos, exigir, idDe } from '../../lib/validacoes';
import { erro } from '../../lib/erros';
import { hashSenha, semSenha } from '../../lib/senha';

const router = Router();

// GET: consulta um perfil pelo ID, sem retornar a senha.
router.get('/:id', async (req, res) => {
  const id = idDe(req.params.id);
  const usuario = await prisma.usuario.findUniqueOrThrow({
    where: { id },
    include: { instrutor: { select: { nome: true } } },
    omit: semSenha,
  });
  res.json(usuario);
});

// POST: cadastra um perfil de aluno.
router.post('/', async (req, res) => {
  exigir(req.body, ['nome', 'email', 'senha']);
  if (typeof req.body.senha !== 'string') {
    throw erro(400, 'Senha inválida');
  }
  const usuario = await prisma.usuario.create({
    data: {
      nome: req.body.nome,
      email: req.body.email,
      senha_hash: hashSenha(req.body.senha),
      plano: req.body.plano,
    },
    omit: semSenha,
  });
  res.status(201).json(usuario);
});

// PATCH: altera nome, e-mail ou plano.
router.patch('/:id', async (req, res) => {
  const id = idDe(req.params.id);
  const data = campos(req.body, ['nome', 'email', 'plano']);
  const usuario = await prisma.usuario.update({ where: { id }, data, omit: semSenha });
  res.json(usuario);
});

// DELETE: exclui um perfil pelo ID.
router.delete('/:id', async (req, res) => {
  const id = idDe(req.params.id);
  await prisma.usuario.delete({ where: { id } });
  res.status(204).end();
});

export default router;
