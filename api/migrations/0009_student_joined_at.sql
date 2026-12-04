-- Existing students have no recorded join date. Leave it unknown for historical reports.
ALTER TABLE students ADD COLUMN joined_at INTEGER;
