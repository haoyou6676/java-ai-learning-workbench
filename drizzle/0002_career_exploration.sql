ALTER TABLE learning_requests ADD COLUMN request_type TEXT NOT NULL DEFAULT 'study' CHECK(request_type IN ('study','career'));
--> statement-breakpoint
CREATE UNIQUE INDEX requests_career_user_idx ON learning_requests(user_id) WHERE request_type='career';
--> statement-breakpoint
CREATE TABLE career_assessments (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id),
  request_id TEXT NOT NULL REFERENCES learning_requests(id),
  parent_id TEXT REFERENCES career_assessments(id),
  kind TEXT NOT NULL CHECK(kind IN ('interests','tasks')),
  version TEXT NOT NULL,
  input_json TEXT NOT NULL,
  report_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX career_user_idx ON career_assessments(user_id,created_at DESC,id DESC);
--> statement-breakpoint
ALTER TABLE learning_followups ADD COLUMN created_due_date TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
UPDATE learning_followups SET created_due_date=due_date;
--> statement-breakpoint
ALTER TABLE learning_followups ADD COLUMN outcome TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE learning_followups ADD COLUMN outcome_author_id TEXT REFERENCES users(id);
