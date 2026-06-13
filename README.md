# HomeFixPro / AdityaFixPro

HomeFixPro is a full-stack service booking SaaS platform built with React, Node.js, Express, MySQL, Docker, AWS, GitHub Actions, Prometheus, and Grafana.

## Project Overview

The platform supports customer, provider, and admin workflows for home service booking.

## Features

- Customer signup/login
- Provider signup/login
- OTP verification service
- Service listing
- Booking workflow
- Admin dashboard
- MySQL database persistence
- Dockerized services
- AWS cloud deployment
- GitHub Actions CI/CD
- Prometheus and Grafana monitoring

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Material UI

### Backend

- Node.js
- Express.js
- JWT authentication
- REST APIs
- Prometheus metrics endpoint

### Database

- MySQL
- AWS RDS MySQL

### DevOps / Cloud

- Docker
- Amazon EC2
- Amazon RDS
- Amazon S3
- Amazon CloudFront
- Amazon ECR
- GitHub Actions
- Terraform

### Monitoring

- Prometheus
- Grafana
- Node Exporter
- MySQL Exporter
- Backend `/metrics` endpoint

## Architecture

```text
Frontend React/Vite
      |
      v
Backend Node.js/Express
      |
      v
MySQL / AWS RDS

Cloud deployment:

CloudFront + S3
      |
      v
EC2/ECS Backend Docker Container
      |
      v
RDS MySQL

Monitoring:

Backend /metrics + Node Exporter + MySQL Exporter
      |
      v
Prometheus
      |
      v
Grafana
```

## Local Setup

1. Clone repository

```bash
git clone <repo-url>
cd adityafixpro-homefixpro
```

2. Install dependencies

```bash
pnpm install
```

3. Setup environment variables

```bash
cp .env.example .env
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/otp-service/.env.example apps/otp-service/.env
```

Update values according to your local or cloud database.

4. Start backend

```bash
pnpm --filter @adityafixpro/backend dev
```

Backend runs on:

```text
http://localhost:5001
```

5. Start frontend

```bash
pnpm --filter @adityafixpro/frontend dev
```

Frontend runs on:

```text
http://localhost:5176
```

## Validation

Backend health:

```bash
curl http://localhost:5001/api/health
```

Backend metrics:

```bash
curl http://localhost:5001/metrics
```

Database check:

```sql
SELECT user_id, name, email, role, created_at
FROM users
ORDER BY user_id DESC
LIMIT 10;
```

## Monitoring

Start monitoring stack:

```bash
cd monitoring
MYSQLD_EXPORTER_PASSWORD=<your-db-password> docker compose -f docker-compose.monitoring.yml up -d
```

Prometheus:

```text
http://localhost:9090
```

Grafana:

```text
http://localhost:3002
```

Grafana uses port `3002` locally because port `3000` is commonly used by the frontend Docker container.

## Documentation

- [Architecture](docs/architecture.md)
- [Deployment Guide](docs/deployment-guide.md)
- [Validation Guide](docs/validation-guide.md)
- [AWS Resources](docs/aws-resources.md)
- [GitHub Actions](docs/github-actions.md)

## Security Notes

This repository does not include:

- Real `.env` files
- AWS access keys
- RDS password
- Private `.pem` key
- Terraform state files
- Real customer data

Only safe example files, schema-only SQL, and demo data are included.

## Author

Aditya Kumar
