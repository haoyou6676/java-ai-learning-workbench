CREATE TABLE learning_followups (
  id TEXT PRIMARY KEY NOT NULL,
  student_id TEXT NOT NULL REFERENCES users(id),
  request_id TEXT NOT NULL REFERENCES learning_requests(id),
  author_id TEXT NOT NULL REFERENCES users(id),
  content TEXT NOT NULL CHECK(length(content) BETWEEN 1 AND 2000),
  due_date TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','done')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  completed_at TEXT
);
--> statement-breakpoint
CREATE INDEX followups_student_idx ON learning_followups(student_id,request_id,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX followups_due_idx ON learning_followups(status,due_date,student_id);
--> statement-breakpoint
CREATE INDEX runs_user_created_idx ON generation_runs(user_id,created_at DESC,id DESC);
