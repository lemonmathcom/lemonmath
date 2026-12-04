CREATE TABLE journey_mock_goals (
  journey_id TEXT NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  exam TEXT NOT NULL,
  exam_date TEXT NOT NULL,
  target INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (journey_id, exam)
);
