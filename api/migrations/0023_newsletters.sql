-- Mails about new materials to the confirmed sign-ups (13/12/2026). One row per mail, written by the owner as a file in
-- newsletters/ and sent by the "Send new-materials email" workflow. ref is that file's name, so running the workflow
-- again for the same file continues the same mail instead of sending it twice. Mails go out in daily batches within
-- Resend's free allowance (the rest waits for the morning cron); newsletter_sent says who already got it.
CREATE TABLE IF NOT EXISTS newsletters (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  subject_vi TEXT NOT NULL,
  body_vi TEXT NOT NULL,
  subject_en TEXT,
  body_en TEXT,
  grade INTEGER,
  created_at INTEGER NOT NULL,
  done_at INTEGER
);
CREATE TABLE IF NOT EXISTS newsletter_sent (
  newsletter_id INTEGER NOT NULL,
  email TEXT NOT NULL,
  at INTEGER NOT NULL,
  PRIMARY KEY (newsletter_id, email)
);
