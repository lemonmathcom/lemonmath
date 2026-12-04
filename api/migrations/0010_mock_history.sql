CREATE TABLE journey_mock_papers (
  journey_id TEXT NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (journey_id, id)
);

CREATE TABLE journey_mock_attempts (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  journey_id TEXT NOT NULL,
  id TEXT NOT NULL,
  paper_id TEXT NOT NULL,
  data TEXT NOT NULL,
  UNIQUE (journey_id, id),
  FOREIGN KEY (journey_id, paper_id) REFERENCES journey_mock_papers(journey_id, id) ON DELETE CASCADE
);

CREATE INDEX journey_mock_attempts_feed ON journey_mock_attempts(journey_id, seq);
CREATE INDEX journey_mock_attempts_paper ON journey_mock_attempts(journey_id, paper_id);
