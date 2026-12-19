CREATE TABLE learning_creations (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  version INTEGER NOT NULL CHECK(version BETWEEN 1 AND 100),
  user_id TEXT NOT NULL REFERENCES users(id),
  lesson_id TEXT NOT NULL REFERENCES generation_runs(id),
  knowledge_point INTEGER NOT NULL CHECK(knowledge_point>=0),
  point_title TEXT NOT NULL,
  title TEXT NOT NULL,
  prediction TEXT NOT NULL,
  document_json TEXT NOT NULL,
  reflection TEXT NOT NULL,
  change_note TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(project_id,version)
);
CREATE INDEX learning_creations_owner ON learning_creations(user_id,lesson_id,created_at DESC,id DESC);
CREATE INDEX learning_creations_project ON learning_creations(project_id,version DESC);
