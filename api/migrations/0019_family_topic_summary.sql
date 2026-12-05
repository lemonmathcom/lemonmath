-- Cache marks by question when parents open the topic report. Existing and new papers
-- use the same grading rules, and deleting a paper also deletes its cached summary.
ALTER TABLE family_assignments ADD COLUMN topic_summary TEXT;

CREATE INDEX family_assignments_topic_history
  ON family_assignments(journey_id, completed_at DESC, id DESC)
  WHERE paper IS NOT NULL AND completed_at IS NOT NULL AND cancelled_at IS NULL;
