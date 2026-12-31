-- Teacher sign-up by e-mail link (30/12/2026, owner): a teacher types an e-mail address, Lemonmath mails a one-time
-- link, and only that link opens the form that creates the account, so nobody can open an account with someone
-- else's address. token is the HMAC of the random key in the link (the key itself is never stored); a link works
-- for SIGNUP_MIN minutes, once, and expired rows go in the daily tidy-up.
CREATE TABLE IF NOT EXISTS signup_links (
  email TEXT PRIMARY KEY,
  token TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  sent INTEGER NOT NULL DEFAULT 1,
  window_start INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS signup_links_token ON signup_links (token);

-- When the teacher's e-mail address was confirmed: by the sign-up link, or by Google (which only gives verified addresses).
ALTER TABLE teachers ADD COLUMN verified_at INTEGER;
UPDATE teachers SET verified_at = created_at WHERE google_sub IS NOT NULL;
