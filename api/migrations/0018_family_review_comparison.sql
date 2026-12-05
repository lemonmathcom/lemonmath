ALTER TABLE family_assignments ADD COLUMN review_source_id TEXT;
ALTER TABLE family_assignments ADD COLUMN review_source_class TEXT NOT NULL DEFAULT '';
ALTER TABLE family_assignments ADD COLUMN review_baseline TEXT;

CREATE INDEX family_assignments_review_source
  ON family_assignments(journey_id, review_source_class, review_source_id, created_at)
  WHERE review_source_id IS NOT NULL;
