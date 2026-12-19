CREATE TABLE learning_tool_tasks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  request_id TEXT NOT NULL REFERENCES learning_requests(id),
  lesson_id TEXT NOT NULL REFERENCES generation_runs(id),
  mode TEXT NOT NULL CHECK(mode IN ('cad','image','video')),
  knowledge_point INTEGER NOT NULL CHECK(knowledge_point>=0),
  point_title TEXT NOT NULL,
  goal TEXT NOT NULL,
  constraints TEXT NOT NULL DEFAULT '',
  input_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','dispatching','queued','running','completed','failed')),
  phase TEXT NOT NULL DEFAULT '',
  progress INTEGER CHECK(progress BETWEEN 0 AND 100),
  artifacts_json TEXT NOT NULL DEFAULT '[]',
  reflection TEXT NOT NULL DEFAULT '',
  error_message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX learning_tools_student_lesson ON learning_tool_tasks(user_id,lesson_id,created_at DESC,id DESC);
CREATE INDEX learning_tools_status ON learning_tool_tasks(status,created_at DESC,id DESC);
