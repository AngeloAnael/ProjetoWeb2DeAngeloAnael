CREATE TABLE "schema_migrations" (version varchar(128) primary key);
CREATE TABLE tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descricao TEXT,
    concluida BOOLEAN NOT NULL DEFAULT 0
, usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE);
CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL
);
-- Dbmate schema migrations
INSERT INTO "schema_migrations" (version) VALUES
  ('20261202114924'),
  ('20261202122034'),
  ('20261202123432'),
  ('20261202123658');
