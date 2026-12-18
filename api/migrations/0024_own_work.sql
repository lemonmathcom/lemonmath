-- 17/12/2026: three classroom additions.
-- 1. Follow-up work made for each student from what they got wrong: the assignment keeps a pool of questions and, in
--    `per`, which questions each student gets ({"<student id>": [indices], "*": [indices for anyone else]}).
ALTER TABLE assignments ADD COLUMN per TEXT;

-- 2. Written answers on paper: a question of kind "es" is answered with photos of the student's work. The teacher's
--    marks and comment for each such question are kept on the attempt ({"<index>": {"p": points, "c": "comment"}}).
ALTER TABLE attempts ADD COLUMN essay TEXT;

-- The photos themselves are in the private R2 bucket lemonmath-bai-lam (key "bai-lam/<id>.jpg"); this table says
-- whose they are. A photo goes with its attempt: when the attempt is removed (30 days after the assignment closes,
-- a reset, a deleted class or account), the daily clean-up removes the photo too. `ink` holds the teacher's pen marks.
CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  attempt_id TEXT NOT NULL,
  item INTEGER NOT NULL,
  size INTEGER NOT NULL,
  ink TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX photos_attempt ON photos (attempt_id);
CREATE INDEX photos_assignment ON photos (assignment_id);

-- 3. A teacher's own question papers, kept in the account (never public) so they can be set again.
CREATE TABLE papers (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  title TEXT NOT NULL,
  lang TEXT NOT NULL,
  items TEXT NOT NULL,
  n INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX papers_teacher ON papers (teacher_id, updated_at);
