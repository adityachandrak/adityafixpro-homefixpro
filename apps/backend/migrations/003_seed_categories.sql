INSERT INTO categories (name, description)
SELECT 'AC Repair', 'AC repair and maintenance services'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'AC Repair');

INSERT INTO categories (name, description)
SELECT 'Cleaning', 'Home and office cleaning services'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Cleaning');

INSERT INTO categories (name, description)
SELECT 'Electrician', 'Electrical repair and installation'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Electrician');

INSERT INTO categories (name, description)
SELECT 'Plumbing', 'Pipe and water leakage services'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Plumbing');

INSERT INTO categories (name, description)
SELECT 'Painting', 'Home painting services'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Painting');

INSERT INTO categories (name, description)
SELECT 'Appliance Repair', 'Home appliance repair services'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Appliance Repair');
