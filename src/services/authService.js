import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError.js';
import * as usuarioRepository from '../repositories/usuarioRepository.js';

export async function registrar({ nome, email, senha }) {
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    throw new AppError(400, 'Campo obrigatório ausente: nome');
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    throw new AppError(400, 'E-mail inválido');
  }
  if (!senha || typeof senha !== 'string' || senha.length < 6) {
    throw new AppError(400, 'A senha deve ter pelo menos 6 caracteres');
  }

  const existente = usuarioRepository.findByEmail(email.trim().toLowerCase());
  if (existente) {
    throw new AppError(409, 'E-mail já cadastrado');
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const usuario = usuarioRepository.create({
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    senhaHash
  });

  const token = gerarToken(usuario);
  return { usuario, token };
}

export async function login({ email, senha }) {
  if (!email || !senha) {
    throw new AppError(400, 'E-mail e senha são obrigatórios');
  }

  const usuario = usuarioRepository.findByEmail(email.trim().toLowerCase());
  if (!usuario) {
    throw new AppError(401, 'Credenciais inválidas');
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
  if (!senhaValida) {
    throw new AppError(401, 'Credenciais inválidas');
  }

  const dadosUsuario = { id: usuario.id, nome: usuario.nome, email: usuario.email };
  const token = gerarToken(dadosUsuario);
  return { usuario: dadosUsuario, token };
}

function gerarToken(usuario) {
  return jwt.sign(
    { id: usuario.id, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );
}
