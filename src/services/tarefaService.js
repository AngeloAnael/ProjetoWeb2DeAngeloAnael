import AppError from '../errors/AppError.js';
import * as tarefaRepository from '../repositories/tarefaRepository.js';

function validate(dados) {
  if (typeof dados?.titulo !== 'string' || dados.titulo.trim() === '') {
    throw new AppError(400, 'Campo obrigatório ausente: titulo');
  }

  const descricao = dados.descricao !== undefined && dados.descricao !== null 
    ? String(dados.descricao).trim() 
    : null;

  const concluida = dados.concluida ?? false;
  if (typeof concluida !== 'boolean') {
    throw new AppError(400, 'O campo concluida deve ser verdadeiro ou falso (boolean)');
  }

  return {
    titulo: dados.titulo.trim(),
    descricao,
    concluida
  };
}

export function listar(usuarioId) {
  return tarefaRepository.findAllByUsuario(usuarioId);
}

export function detalhar(id, usuarioId) {
  const tarefa = tarefaRepository.findById(id);
  if (!tarefa) {
    throw new AppError(404, 'Tarefa não encontrada');
  }
  if (tarefa.usuario_id !== usuarioId) {
    throw new AppError(403, 'Acesso negado: esta tarefa pertence a outro usuário');
  }
  return tarefa;
}

export function cadastrar(dados, usuarioId) {
  const validados = validate(dados);
  return tarefaRepository.create({ ...validados, usuarioId });
}

export function editar(id, dados, usuarioId) {
  detalhar(id, usuarioId);
  const validados = validate(dados);
  return tarefaRepository.update(id, validados);
}

export function remover(id, usuarioId) {
  detalhar(id, usuarioId);
  tarefaRepository.remove(id);
}
