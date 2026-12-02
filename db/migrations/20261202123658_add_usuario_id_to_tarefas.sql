-- migrate:up
ALTER TABLE tarefas ADD COLUMN usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE;

-- migrate:down
ALTER TABLE tarefas DROP COLUMN usuario_id;
