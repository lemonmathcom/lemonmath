-- Google's stable account identifier. Existing password accounts leave it unset.
ALTER TABLE teachers ADD COLUMN google_sub TEXT;
CREATE UNIQUE INDEX teachers_google_sub ON teachers(google_sub);
