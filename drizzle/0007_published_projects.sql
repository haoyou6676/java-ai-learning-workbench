CREATE TABLE published_projects (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 120),
  author_name TEXT NOT NULL CHECK(length(author_name) BETWEEN 1 AND 40),
  language TEXT NOT NULL CHECK(language IN ('java','python','c','javascript','sql','other')),
  summary TEXT NOT NULL CHECK(length(summary) BETWEEN 1 AND 2000),
  learning_goal TEXT NOT NULL CHECK(length(learning_goal) BETWEEN 1 AND 800),
  code TEXT NOT NULL DEFAULT '' CHECK(length(code)<=16000),
  demo_url TEXT NOT NULL DEFAULT '' CHECK(length(demo_url)<=1500),
  source_url TEXT NOT NULL DEFAULT '' CHECK(length(source_url)<=1500),
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  version INTEGER NOT NULL DEFAULT 1 CHECK(version>0),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);
CREATE INDEX published_projects_public ON published_projects(status,published_at DESC,id DESC);
CREATE INDEX published_projects_owner ON published_projects(user_id,updated_at DESC,id DESC);
