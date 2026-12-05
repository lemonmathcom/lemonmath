ALTER TABLE family_assignments ADD COLUMN kind TEXT NOT NULL DEFAULT 'lesson';
ALTER TABLE family_assignments ADD COLUMN title TEXT;
ALTER TABLE family_assignments ADD COLUMN paper TEXT;
ALTER TABLE family_assignments ADD COLUMN duration_min INTEGER NOT NULL DEFAULT 0;
ALTER TABLE family_assignments ADD COLUMN started_at INTEGER;
ALTER TABLE family_assignments ADD COLUMN answers TEXT NOT NULL DEFAULT '{}';

DROP TRIGGER family_assignments_on_sync;
CREATE TRIGGER family_assignments_on_sync AFTER UPDATE OF data ON journeys
WHEN EXISTS (SELECT 1 FROM family_assignments WHERE journey_id = NEW.id AND kind = 'lesson' AND completed_at IS NULL AND cancelled_at IS NULL)
BEGIN
  UPDATE family_assignments SET (completed_at, score) = (
    SELECT json_extract(e.value, '$.t'), 10.0 * json_extract(e.value, '$.g') / json_extract(e.value, '$.m')
    FROM json_each(NEW.data, '$.log') AS e
    WHERE json_extract(e.value, '$.l') = family_assignments.lesson_id
      AND json_extract(e.value, '$.t') BETWEEN family_assignments.created_at AND NEW.updated_at
    ORDER BY json_extract(e.value, '$.t'), e.key
    LIMIT 1
  ) WHERE journey_id = NEW.id AND kind = 'lesson' AND completed_at IS NULL AND cancelled_at IS NULL
    AND EXISTS (
      SELECT 1 FROM json_each(NEW.data, '$.log') AS e
      WHERE json_extract(e.value, '$.l') = family_assignments.lesson_id
        AND json_extract(e.value, '$.t') BETWEEN family_assignments.created_at AND NEW.updated_at
    );
END;
