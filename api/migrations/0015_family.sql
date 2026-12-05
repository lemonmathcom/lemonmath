ALTER TABLE journeys ADD COLUMN parent_key TEXT;
CREATE UNIQUE INDEX journeys_parent_key ON journeys(parent_key) WHERE parent_key IS NOT NULL;

CREATE TABLE family_assignments (
  id TEXT PRIMARY KEY,
  journey_id TEXT NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  due_at INTEGER NOT NULL,
  cancelled_at INTEGER,
  completed_at INTEGER,
  score REAL
);
CREATE INDEX family_assignments_journey ON family_assignments(journey_id, due_at);
CREATE UNIQUE INDEX family_assignments_pending ON family_assignments(journey_id, lesson_id)
  WHERE completed_at IS NULL AND cancelled_at IS NULL;

-- Keep the first submitted score with the assignment after the journey log rolls over.
CREATE TRIGGER family_assignments_on_sync AFTER UPDATE OF data ON journeys
WHEN EXISTS (SELECT 1 FROM family_assignments WHERE journey_id = NEW.id AND completed_at IS NULL AND cancelled_at IS NULL)
BEGIN
  UPDATE family_assignments SET (completed_at, score) = (
    SELECT json_extract(e.value, '$.t'), 10.0 * json_extract(e.value, '$.g') / json_extract(e.value, '$.m')
    FROM json_each(NEW.data, '$.log') AS e
    WHERE json_extract(e.value, '$.l') = family_assignments.lesson_id
      AND json_extract(e.value, '$.t') BETWEEN family_assignments.created_at AND NEW.updated_at
    ORDER BY json_extract(e.value, '$.t'), e.key
    LIMIT 1
  ) WHERE journey_id = NEW.id AND completed_at IS NULL AND cancelled_at IS NULL
    AND EXISTS (
      SELECT 1 FROM json_each(NEW.data, '$.log') AS e
      WHERE json_extract(e.value, '$.l') = family_assignments.lesson_id
        AND json_extract(e.value, '$.t') BETWEEN family_assignments.created_at AND NEW.updated_at
    );
END;
