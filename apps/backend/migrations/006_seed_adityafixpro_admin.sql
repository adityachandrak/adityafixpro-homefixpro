INSERT INTO users (name, email, phone, password, role, status)
VALUES (
  'AdityaFixPro Admin',
  'admin@adityafixpro.com',
  '9999999999',
  '$2a$10$replaceWithDemoHashOnly',
  'admin',
  'active'
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  phone = VALUES(phone),
  password = VALUES(password),
  role = VALUES(role),
  status = VALUES(status);
