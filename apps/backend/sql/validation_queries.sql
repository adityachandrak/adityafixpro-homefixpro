USE homefixpro;

-- Safer terminal command:
-- mysql -u root -p homefixpro
-- Then enter your password when prompted.

SELECT 'users' AS table_name, COUNT(*) AS total FROM users
UNION ALL
SELECT 'providers', COUNT(*) FROM providers
UNION ALL
SELECT 'categories', COUNT(*) FROM categories
UNION ALL
SELECT 'services', COUNT(*) FROM services
UNION ALL
SELECT 'bookings', COUNT(*) FROM bookings
UNION ALL
SELECT 'payments', COUNT(*) FROM payments
UNION ALL
SELECT 'reviews', COUNT(*) FROM reviews;

SELECT
  role,
  COUNT(*) AS total
FROM users
GROUP BY role;

SELECT
  p.provider_id,
  u.user_id,
  u.name,
  u.email,
  p.company_name,
  p.skill_category,
  p.service_area,
  p.experience_years,
  p.availability_status,
  p.verification_status
FROM providers p
JOIN users u ON p.user_id = u.user_id
ORDER BY p.provider_id;

SELECT
  s.service_id,
  s.title,
  s.category_id,
  c.name AS category_name,
  s.category AS category_text,
  s.price,
  s.duration_minutes,
  s.provider_id,
  p.company_name,
  s.is_active
FROM services s
LEFT JOIN categories c ON s.category_id = c.category_id
LEFT JOIN providers p ON s.provider_id = p.provider_id
ORDER BY s.service_id;

SELECT
  b.booking_id,
  customer.name AS customer_name,
  s.title AS service_title,
  p.company_name AS provider_name,
  b.booking_date,
  b.booking_time,
  b.address,
  b.status,
  b.payment_status,
  b.total_amount,
  b.notes
FROM bookings b
JOIN users customer ON b.customer_id = customer.user_id
JOIN services s ON b.service_id = s.service_id
LEFT JOIN providers p ON b.provider_id = p.provider_id
ORDER BY b.booking_id DESC;

SELECT
  pay.payment_id,
  pay.booking_id,
  s.title AS service_title,
  pay.amount,
  pay.currency,
  pay.payment_status,
  pay.payment_method,
  pay.transaction_id,
  pay.created_at
FROM payments pay
JOIN bookings b ON pay.booking_id = b.booking_id
JOIN services s ON b.service_id = s.service_id
ORDER BY pay.payment_id DESC;

SELECT
  b.booking_id,
  s.title,
  s.price AS current_service_price,
  b.total_amount AS booked_price,
  b.created_at
FROM bookings b
JOIN services s ON b.service_id = s.service_id
ORDER BY b.booking_id DESC;
