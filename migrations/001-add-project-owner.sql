ALTER TABLE projects
ADD COLUMN owner_id INTEGER;

UPDATE projects
SET owner_id = 1
WHERE owner_id IS NULL;

ALTER TABLE projects
ALTER COLUMN owner_id SET NOT NULL;