CREATE TABLE reading_annotations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  lesson_id TEXT NOT NULL REFERENCES generation_runs(id),
  section_index INTEGER NOT NULL CHECK(section_index>=0),
  field TEXT NOT NULL CHECK(field IN ('text','example')),
  start_offset INTEGER NOT NULL CHECK(start_offset>=0),
  end_offset INTEGER NOT NULL CHECK(end_offset>start_offset),
  quote TEXT NOT NULL,
  style TEXT NOT NULL CHECK(style IN ('underline','red')),
  note TEXT NOT NULL DEFAULT '',
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX reading_annotations_owner ON reading_annotations(user_id,lesson_id,section_index,start_offset);
