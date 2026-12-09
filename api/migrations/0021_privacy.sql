-- Proof of consent (Decree 356/2025/ND-CP asks that consent be kept, with when it was given and to what).
-- consent_ver is the date of the privacy policy and teacher terms that were agreed to (CONSENT_VER in src/index.js);
-- the text of each version is in the site's git history (content/*/privacy.md, content/*/teacher-terms.md).
ALTER TABLE teachers ADD COLUMN consent_ver TEXT;
ALTER TABLE teachers ADD COLUMN consent_at INTEGER;

-- Accounts nobody uses: seen_at is the last time the teacher used the account; after two years without use the
-- teacher is warned by e-mail (warned_at) and the account is removed 30 days later unless they come back.
ALTER TABLE teachers ADD COLUMN seen_at INTEGER;
ALTER TABLE teachers ADD COLUMN warned_at INTEGER;
-- Best guess for existing accounts: the last session started (sessions last 30 days), else the sign-up time.
UPDATE teachers SET seen_at = COALESCE((SELECT max(expires_at) - 2592000000 FROM sessions WHERE teacher_id = teachers.id), created_at);
UPDATE teachers SET seen_at = created_at WHERE seen_at < created_at;
CREATE INDEX teachers_seen ON teachers(seen_at);

-- The "my parent agrees" tick for learning codes and study groups.
ALTER TABLE journeys ADD COLUMN consent_ver TEXT;
ALTER TABLE journeys ADD COLUMN consent_at INTEGER;
ALTER TABLE group_members ADD COLUMN consent_ver TEXT;
ALTER TABLE group_members ADD COLUMN consent_at INTEGER;

-- Live class tests and arena rooms live on Firebase under live/<6 digits>. Firebase does not let anyone list the
-- rooms, so the pages register each new room here, and the second daily cron deletes rooms nobody closed.
CREATE TABLE live_rooms (
  code TEXT PRIMARY KEY,
  at INTEGER NOT NULL
);
CREATE INDEX live_rooms_at ON live_rooms(at);
