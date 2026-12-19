CREATE TABLE lesson_images (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  status TEXT NOT NULL CHECK(status IN ('generating','ready','failed')),
  title TEXT NOT NULL,
  model TEXT NOT NULL,
  mime TEXT,
  image_base64 TEXT CHECK(length(image_base64)<=1900000),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX lesson_images_owner ON lesson_images(user_id,created_at);
