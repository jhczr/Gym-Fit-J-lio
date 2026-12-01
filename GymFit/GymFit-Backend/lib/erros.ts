import type { NextFunction, Request, Response } from 'express';

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
export const erro = (status: number, mensagem: string) => new HttpError(status, mensagem);

// Tratamento central de erros: as rotas só precisam dar `throw erro(...)`.
// Códigos P2xxx são erros conhecidos do Prisma.
export function tratarErros(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err?.code === 'P2002') return res.status(409).json({ erro: 'Já existe um registro com esse valor (ex.: e-mail repetido)' });
  if (err?.code === 'P2003') return res.status(400).json({ erro: 'Referência inválida: o registro relacionado não existe' });
  if (err?.code === 'P2025') return res.status(404).json({ erro: 'Registro não encontrado' });
  if (err?.name === 'PrismaClientValidationError') return res.status(400).json({ erro: 'Dados inválidos: confira os campos e os tipos enviados' });
  if (err?.status) return res.status(err.status).json({ erro: err.message });
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
}
