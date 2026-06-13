# End-to-End Validation Guide

## 1. Frontend validation

```bash
pnpm --filter @adityafixpro/frontend dev
```

Open:

```text
http://localhost:5176
```

Validate:

- Home page loads
- Signup page opens
- Login page opens
- Dashboard opens after login

## 2. Backend validation

```bash
pnpm --filter @adityafixpro/backend dev
```

Health check:

```bash
curl http://localhost:5001/api/health
```

Expected: a JSON success response.

## 3. Database validation

```bash
mysql -h <DB_HOST> -P 3306 -u <DB_USER> -p homefixpro
```

Check users:

```sql
SELECT user_id, name, email, role, created_at
FROM users
ORDER BY user_id DESC
LIMIT 10;
```

## 4. Signup validation

- Open frontend
- Register a new customer
- Verify user record in MySQL

## 5. OTP validation

- Start OTP service
- Signup user
- Trigger OTP
- Verify OTP response
- Confirm user status update

## 6. Docker validation

```bash
docker compose up -d
docker ps
docker compose logs -f
```

## 7. Monitoring validation

Prometheus:

```text
http://localhost:9090
```

Grafana:

```text
http://localhost:3002
```

Validate:

- Backend target is UP
- Node exporter is UP
- MySQL exporter is UP
- API request metrics increase after traffic
