USE homefixpro;

INSERT INTO categories (name, description) VALUES
('AC Repair', 'AC repair and maintenance services'),
('Cleaning', 'Home and office cleaning services'),
('Electrician', 'Electrical repair and installation'),
('Plumbing', 'Pipe and water leakage services'),
('Painting', 'Home painting services'),
('Appliance Repair', 'Home appliance repair services');

INSERT INTO users (name, email, phone, password, role, status) VALUES
('AdityaFixPro Admin', 'admin@adityafixpro.com', '9999999999', '$2a$10$replaceWithDemoHashOnly', 'admin', 'active'),
('TechCool Provider', 'provider@homefixpro.com', '8888888888', '$2a$10$replaceWithDemoHashOnly', 'provider', 'active'),
('John Customer', 'customer@homefixpro.com', '7777777777', '$2a$10$replaceWithDemoHashOnly', 'customer', 'active');

INSERT INTO providers (
  user_id,
  company_name,
  skill_category,
  description,
  service_area,
  experience_years,
  availability_status,
  verification_status
) VALUES
(2, 'TechCool Services', 'AC Repair', 'Expert AC repair and maintenance provider', 'Pune', 5, 'available', 'verified');

INSERT INTO services (
  title,
  category_id,
  category,
  description,
  price,
  duration_minutes,
  provider_id,
  image_url
) VALUES
('AC Repair & Maintenance', 1, 'AC Repair', 'Professional AC repair, gas refill, cooling issue fixing and maintenance.', 1250.00, 90, 1, ''),
('Home Cleaning', 2, 'Cleaning', 'Deep cleaning service for bedroom, kitchen, bathroom and full house.', 1000.00, 120, 1, ''),
('Electrical Wiring', 3, 'Electrician', 'Safe electrical wiring, switchboard repair and fan installation.', 1500.00, 90, 1, ''),
('Plumbing Service', 4, 'Plumbing', 'Leakage repair, tap fitting, pipe replacement and bathroom plumbing.', 900.00, 60, 1, '');
