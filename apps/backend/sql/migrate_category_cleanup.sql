USE homefixpro;

INSERT INTO categories (name, description)
VALUES ('Appliance Repair', 'Home appliance repair services')
ON DUPLICATE KEY UPDATE description = VALUES(description);

UPDATE services s
JOIN categories c ON c.name = s.category
SET s.category_id = c.category_id
WHERE s.category_id IS NULL;

SET @index_exists = (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.STATISTICS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'services'
    AND INDEX_NAME = 'idx_services_category_id'
);

SET @create_index_sql = IF(
  @index_exists = 0,
  'CREATE INDEX idx_services_category_id ON services(category_id)',
  'SELECT 1'
);

PREPARE create_index_stmt FROM @create_index_sql;
EXECUTE create_index_stmt;
DEALLOCATE PREPARE create_index_stmt;
