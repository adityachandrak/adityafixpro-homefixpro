USE homefixpro;

INSERT INTO users (name, email, phone, password, role, status)
VALUES
  ('Demo Customer', 'demo.customer@example.com', '9999999999', '$2a$10$replaceWithDemoHashOnly', 'customer', 'active'),
  ('Demo Provider', 'demo.provider@example.com', '8888888888', '$2a$10$replaceWithDemoHashOnly', 'provider', 'active'),
  ('Demo Admin', 'demo.admin@example.com', '7777777777', '$2a$10$replaceWithDemoHashOnly', 'admin', 'active');

INSERT INTO categories (name, description)
VALUES
  ('Plumbing', 'Pipe leakage and bathroom repair'),
  ('Electrical', 'Fan, light, switch and wiring repair'),
  ('Cleaning', 'Home and office cleaning');
