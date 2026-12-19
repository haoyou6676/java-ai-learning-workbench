CREATE TABLE student_workspace (
  user_id TEXT PRIMARY KEY REFERENCES users(id),
  data_json TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1 CHECK(version>0),
  updated_at TEXT NOT NULL
);
