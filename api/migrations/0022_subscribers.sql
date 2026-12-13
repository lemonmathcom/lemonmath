-- Parents and teachers who asked for an e-mail when Lemonmath publishes new materials (13/12/2026).
-- Double opt-in: a row stays unconfirmed until the link in the confirmation mail is opened; unconfirmed rows go after 7 days.
-- token is the HMAC of the random key in the confirmation link; leave_token the HMAC of the unsubscribe key, which the
-- API derives from the address and PEPPER, so every later mail can carry a working unsubscribe link (keys are never stored).
CREATE TABLE IF NOT EXISTS subscribers (
  email TEXT PRIMARY KEY,
  lang TEXT NOT NULL DEFAULT 'vi',
  grade INTEGER,
  token TEXT NOT NULL,
  leave_token TEXT NOT NULL,
  consent_ver TEXT NOT NULL,
  consent_at INTEGER NOT NULL,
  confirmed_at INTEGER,
  mailed_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS subscribers_token ON subscribers (token);
CREATE INDEX IF NOT EXISTS subscribers_leave ON subscribers (leave_token);
CREATE INDEX IF NOT EXISTS subscribers_pending ON subscribers (confirmed_at, created_at);
