import crypto from 'node:crypto';

// Usado nas consultas de usuário para nunca devolver a senha.
export const semSenha = { senha_hash: true } as const;

// Senha nunca é guardada em texto puro (usado pelo seed; o Login/Cadastro é de outro membro).
export function hashSenha(senha: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(senha, salt, 64).toString('hex')}`;
}
