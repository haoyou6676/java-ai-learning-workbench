CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student','admin')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','disabled')),
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX users_created_idx ON users(created_at DESC,id DESC);
--> statement-breakpoint
CREATE TABLE auth_sessions (
  token_hash TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX auth_sessions_expiry_idx ON auth_sessions(expires_at);
--> statement-breakpoint
CREATE TABLE bootstrap_claims (
  id TEXT PRIMARY KEY NOT NULL CHECK (id='administrator'),
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY NOT NULL,
  count INTEGER NOT NULL,
  resets_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX rate_limits_expiry_idx ON rate_limits(resets_at);
--> statement-breakpoint
CREATE TABLE learning_requests (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id),
  goal TEXT NOT NULL,
  baseline TEXT NOT NULL DEFAULT '',
  minutes INTEGER NOT NULL CHECK (minutes BETWEEN 5 AND 240),
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','in_progress','completed','blocked')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX requests_user_idx ON learning_requests(user_id,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX requests_status_idx ON learning_requests(status,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX requests_created_idx ON learning_requests(created_at DESC,id DESC);
--> statement-breakpoint
CREATE TABLE generation_runs (
  id TEXT PRIMARY KEY NOT NULL,
  request_id TEXT NOT NULL REFERENCES learning_requests(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  provider TEXT,
  model TEXT,
  prompt_version TEXT NOT NULL DEFAULT 'teaching-v1',
  stage TEXT NOT NULL CHECK (stage IN ('created','diagnosing','retrieving','teaching','practicing','completed')),
  status TEXT NOT NULL CHECK (status IN ('queued','running','completed','failed','unavailable')),
  input_json TEXT NOT NULL,
  output_text TEXT,
  sources_json TEXT NOT NULL DEFAULT '[]',
  error_code TEXT,
  error_message TEXT,
  started_at TEXT,
  completed_at TEXT,
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX runs_request_idx ON generation_runs(request_id,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX runs_status_idx ON generation_runs(status,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX runs_created_idx ON generation_runs(created_at DESC,id DESC);
--> statement-breakpoint
CREATE TABLE feedback_issues (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id),
  request_id TEXT REFERENCES learning_requests(id),
  run_id TEXT REFERENCES generation_runs(id),
  category TEXT NOT NULL CHECK (category IN ('content','teaching','sources','system','other')),
  description TEXT NOT NULL,
  expected_result TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','reviewing','resolved','closed')),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high')),
  resolution TEXT NOT NULL DEFAULT '',
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX issues_user_idx ON feedback_issues(user_id,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX issues_status_idx ON feedback_issues(status,created_at DESC,id DESC);
--> statement-breakpoint
CREATE INDEX issues_created_idx ON feedback_issues(created_at DESC,id DESC);
--> statement-breakpoint
CREATE TABLE issue_revisions (
  id TEXT PRIMARY KEY NOT NULL,
  issue_id TEXT NOT NULL REFERENCES feedback_issues(id),
  actor_id TEXT NOT NULL REFERENCES users(id),
  from_version INTEGER NOT NULL,
  to_version INTEGER NOT NULL,
  before_json TEXT NOT NULL,
  after_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(issue_id,to_version)
);
--> statement-breakpoint
CREATE INDEX revisions_issue_idx ON issue_revisions(issue_id,created_at DESC,id DESC);
--> statement-breakpoint
CREATE TABLE audit_events (
  id TEXT PRIMARY KEY NOT NULL,
  actor_id TEXT NOT NULL REFERENCES users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  detail_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX audit_created_idx ON audit_events(created_at DESC,id DESC);
