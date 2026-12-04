CREATE INDEX classes_name_lookup ON classes(name COLLATE NOCASE);
CREATE INDEX students_class_number ON students(class_id, no) WHERE active = 1;
