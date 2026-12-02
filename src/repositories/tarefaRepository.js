import db from '../database/connection.js';

export function findAllByUsuario(usuarioId) {
  return db.prepare('SELECT * FROM tarefas WHERE usuario_id = ?').all(usuarioId);
}

export function findById(id) {
  return db.prepare('SELECT * FROM tarefas WHERE id = ?').get(id);
}

export function create({ titulo, descricao, concluida, usuarioId }) {
  return db
    .prepare('INSERT INTO tarefas (titulo, descricao, concluida, usuario_id) VALUES (?, ?, ?, ?) RETURNING *')
    .get(titulo, descricao, concluida ? 1 : 0, usuarioId);
}

export function update(id, { titulo, descricao, concluida }) {
  return db
    .prepare('UPDATE tarefas SET titulo = ?, descricao = ?, concluida = ? WHERE id = ? RETURNING *')
    .get(titulo, descricao, concluida ? 1 : 0, id);
}

export function remove(id) {
  db.prepare('DELETE FROM tarefas WHERE id = ?').run(id);
}
