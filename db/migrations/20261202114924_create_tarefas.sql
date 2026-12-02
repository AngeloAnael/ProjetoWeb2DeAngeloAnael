-- migrate:up
CREATE TABLE tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descricao TEXT,
    concluida BOOLEAN NOT NULL DEFAULT 0
);

-- migrate:down
DROP TABLE tarefas;,
