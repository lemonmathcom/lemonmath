CREATE TABLE family_class_links (
  journey_id TEXT NOT NULL REFERENCES journeys(id) ON DELETE CASCADE,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  PRIMARY KEY (journey_id, class_id)
);
CREATE INDEX family_class_links_student ON family_class_links(student_id);

-- A teacher who removes a student or changes their PIN also revokes family access.
CREATE TRIGGER family_class_links_revoke AFTER UPDATE OF pin, active ON students
WHEN NEW.pin <> OLD.pin OR NEW.active <> 1
BEGIN
  DELETE FROM family_class_links WHERE student_id = NEW.id;
END;
