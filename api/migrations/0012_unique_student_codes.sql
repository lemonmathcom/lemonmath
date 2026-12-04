-- Double literal tildes in names so that an allocated suffix cannot collide with a class name.
CREATE TABLE class_student_codes (
  class_id TEXT PRIMARY KEY,
  name TEXT NOT NULL COLLATE NOCASE,
  variant INTEGER NOT NULL,
  prefix TEXT COLLATE NOCASE GENERATED ALWAYS AS (
    replace(name, '~', '~~') || CASE WHEN variant = 0 THEN '' ELSE '~' || variant END
  ) VIRTUAL UNIQUE
);
CREATE UNIQUE INDEX class_student_codes_name_variant ON class_student_codes(name, variant);

-- A previously shared code is ambiguous for every class that had it, so scope all of them.
INSERT INTO class_student_codes (class_id, name, variant)
SELECT id, name, CASE WHEN count(*) OVER (PARTITION BY name COLLATE NOCASE) = 1 THEN 0
  ELSE row_number() OVER (PARTITION BY name COLLATE NOCASE ORDER BY created_at, id) END
FROM classes;

CREATE TRIGGER class_student_code_created AFTER INSERT ON classes
BEGIN
  INSERT INTO class_student_codes (class_id, name, variant)
  VALUES (NEW.id, NEW.name, COALESCE((SELECT max(variant) + 1 FROM class_student_codes WHERE name = NEW.name), 0));
END;

CREATE TRIGGER class_student_code_renamed AFTER UPDATE OF name ON classes
WHEN NEW.name <> OLD.name
BEGIN
  UPDATE class_student_codes SET name = NEW.name, variant = CASE WHEN name = NEW.name THEN variant
    ELSE COALESCE((SELECT max(other.variant) + 1 FROM class_student_codes other WHERE other.name = NEW.name), 0) END
  WHERE class_id = NEW.id;
END;

CREATE TRIGGER class_student_code_deleted AFTER DELETE ON classes
BEGIN
  DELETE FROM class_student_codes WHERE class_id = OLD.id;
END;

-- Older concurrent roster edits could reuse a number. Keep the first active entry at that number.
WITH ranked AS (
  SELECT id, class_id, no, max(no) OVER (PARTITION BY class_id) AS last_no,
    row_number() OVER (PARTITION BY class_id, no ORDER BY active DESC, joined_at, id) AS position
  FROM students
), repairs AS (
  SELECT id, last_no + row_number() OVER (PARTITION BY class_id ORDER BY no, position) AS new_no
  FROM ranked WHERE position > 1
)
UPDATE students SET no = (SELECT new_no FROM repairs WHERE repairs.id = students.id)
WHERE id IN (SELECT id FROM repairs);

DROP INDEX classes_name_lookup;
DROP INDEX students_class_number;
CREATE UNIQUE INDEX students_class_number ON students(class_id, no);
