-- Retain only the fields used in teacher reports. Full assignments and attempts still expire.
CREATE TABLE class_report_assignments (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  mode TEXT NOT NULL,
  open_at INTEGER NOT NULL,
  close_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX class_report_assignments_class_date ON class_report_assignments(class_id, close_at);
CREATE INDEX class_report_assignments_expiry ON class_report_assignments(close_at);

CREATE TABLE class_report_scores (
  assignment_id TEXT NOT NULL REFERENCES class_report_assignments(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  submitted_at INTEGER NOT NULL,
  score REAL,
  max REAL,
  PRIMARY KEY (assignment_id, student_id)
);
CREATE INDEX class_report_scores_student ON class_report_scores(student_id);
