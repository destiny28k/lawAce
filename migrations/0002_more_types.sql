-- Allow two more document types: 'act' (bare acts) and 'syllabus' (syllabus and exam circulars).
-- SQLite can't change a CHECK constraint in place, so the table is rebuilt with its rows kept.
CREATE TABLE notes_new (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  type        TEXT NOT NULL CHECK (type IN ('notes', 'brief', 'pyq', 'moot', 'act', 'syllabus')),
  university  TEXT NOT NULL,
  course      TEXT NOT NULL,
  semester    INTEGER NOT NULL,        -- 0 = applies to every semester (syllabus documents)
  paper       TEXT NOT NULL,
  subject     TEXT,
  author      TEXT NOT NULL DEFAULT 'LawAce',
  pages       INTEGER,
  file_key    TEXT NOT NULL,
  file_size   INTEGER NOT NULL DEFAULT 0,
  published   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT INTO notes_new SELECT id, slug, title, summary, type, university, course, semester, paper, subject,
  author, pages, file_key, file_size, published, created_at FROM notes;
DROP TABLE notes;
ALTER TABLE notes_new RENAME TO notes;
CREATE INDEX notes_by_sem ON notes (university, course, semester);
CREATE INDEX notes_by_subject ON notes (subject);
