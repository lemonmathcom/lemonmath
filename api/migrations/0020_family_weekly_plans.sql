CREATE TABLE family_week_plans (
  id TEXT PRIMARY KEY,
  journey_id TEXT NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  week_start INTEGER NOT NULL,
  goal TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  UNIQUE(journey_id, week_start)
);

ALTER TABLE family_assignments ADD COLUMN plan_id TEXT REFERENCES family_week_plans(id) ON DELETE SET NULL;
CREATE INDEX family_assignments_plan ON family_assignments(plan_id) WHERE plan_id IS NOT NULL;
