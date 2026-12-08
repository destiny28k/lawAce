-- One row per published note. The PDF itself lives in R2 under `file_key`.
CREATE TABLE notes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  type        TEXT NOT NULL CHECK (type IN ('notes', 'brief', 'pyq', 'moot')),
  university  TEXT NOT NULL,           -- e.g. 'mu'
  course      TEXT NOT NULL,           -- 'llb3' | 'llb5' | 'llm'
  semester    INTEGER NOT NULL,
  paper       TEXT NOT NULL,           -- syllabus paper name, e.g. 'Law of Crimes'
  subject     TEXT,                    -- shelf subject it files under, if any
  author      TEXT NOT NULL DEFAULT 'LawAce',
  pages       INTEGER,
  file_key    TEXT NOT NULL,
  file_size   INTEGER NOT NULL DEFAULT 0,
  published   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX notes_by_sem ON notes (university, course, semester);
CREATE INDEX notes_by_subject ON notes (subject);
