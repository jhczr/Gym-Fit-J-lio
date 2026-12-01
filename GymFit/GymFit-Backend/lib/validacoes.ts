import { erro } from './erros';

// Garante que o body trouxe todos os campos obrigatórios.
export function exigir(body: Record<string, any>, campos: string[]) {
  const faltando = campos.filter((c) => body[c] === undefined || body[c] === null || body[c] === '');
  if (faltando.length) throw erro(400, `Campos obrigatórios: ${faltando.join(', ')}`);
}

// Converte um id vindo da URL/query em número (ou responde 400).
export function idDe(valor: unknown, nome = 'id'): number {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) throw erro(400, `${nome} inválido`);
  return n;
}
export function idOpcional(valor: unknown, nome = 'id'): number | undefined {
  if (valor === undefined || valor === '') return undefined;
  return idDe(valor, nome);
}

// PATCH: pega só os campos enviados (e permitidos).
export function campos(body: Record<string, any>, permitidos: string[]) {
  const data: Record<string, any> = {};
  for (const c of permitidos) if (body[c] !== undefined) data[c] = body[c];
  if (!Object.keys(data).length) throw erro(400, `Envie ao menos um destes campos: ${permitidos.join(', ')}`);
  return data;
}

