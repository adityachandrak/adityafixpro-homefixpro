INSERT INTO users (name, email, phone, password, role, status)
SELECT
  'AdityaFixPro Admin',
  'admin@adityafixpro.com',
  '9999999999',
  '$2a$10$replaceWithDemoHashOnly',
  'admin',
  'active'
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE email = 'admin@adityafixpro.com'
);
