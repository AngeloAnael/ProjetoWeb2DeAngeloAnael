import * as tarefaService from '../services/tarefaService.js';

export function listar(req, res) {
  const tarefas = tarefaService.listar(req.usuarioId);
  res.json(tarefas);
}

export function detalhar(req, res) {
  const tarefa = tarefaService.detalhar(Number(req.params.id), req.usuarioId);
  res.json(tarefa);
}

export function cadastrar(req, res) {
  const tarefa = tarefaService.cadastrar(req.body, req.usuarioId);
  res.status(201).json(tarefa);
}

export function editar(req, res) {
  const tarefa = tarefaService.editar(Number(req.params.id), req.body, req.usuarioId);
  res.json(tarefa);
}

export function remover(req, res) {
  tarefaService.remover(Number(req.params.id), req.usuarioId);
  res.status(204).send();
}
