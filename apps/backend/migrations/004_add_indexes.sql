DROP PROCEDURE IF EXISTS add_index_if_missing;

DELIMITER $$

CREATE PROCEDURE add_index_if_missing(
  IN table_name_input VARCHAR(64),
  IN index_name_input VARCHAR(64),
  IN create_statement_input TEXT
)
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.statistics
    WHERE table_schema = DATABASE()
      AND table_name = table_name_input
      AND index_name = index_name_input
  ) THEN
    SET @create_index_sql = create_statement_input;
    PREPARE create_index_stmt FROM @create_index_sql;
    EXECUTE create_index_stmt;
    DEALLOCATE PREPARE create_index_stmt;
  END IF;
END$$

DELIMITER ;

CALL add_index_if_missing('users', 'idx_users_email', 'CREATE INDEX idx_users_email ON users(email)');
CALL add_index_if_missing('users', 'idx_users_role', 'CREATE INDEX idx_users_role ON users(role)');
CALL add_index_if_missing('services', 'idx_services_category_id', 'CREATE INDEX idx_services_category_id ON services(category_id)');
CALL add_index_if_missing('services', 'idx_services_category', 'CREATE INDEX idx_services_category ON services(category)');
CALL add_index_if_missing('services', 'idx_services_provider', 'CREATE INDEX idx_services_provider ON services(provider_id)');
CALL add_index_if_missing('bookings', 'idx_bookings_customer', 'CREATE INDEX idx_bookings_customer ON bookings(customer_id)');
CALL add_index_if_missing('bookings', 'idx_bookings_provider', 'CREATE INDEX idx_bookings_provider ON bookings(provider_id)');
CALL add_index_if_missing('bookings', 'idx_bookings_status', 'CREATE INDEX idx_bookings_status ON bookings(status)');
CALL add_index_if_missing('bookings', 'idx_bookings_date', 'CREATE INDEX idx_bookings_date ON bookings(booking_date)');

DROP PROCEDURE add_index_if_missing;
