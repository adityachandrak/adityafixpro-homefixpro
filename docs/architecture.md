# HomeFixPro Architecture

HomeFixPro is a full-stack service booking platform with customer, provider, and admin workflows.

## High-level architecture

```text
User Browser
   |
   v
Frontend React/Vite
   |
   v
Backend Node.js/Express API
   |
   v
MySQL / AWS RDS
```

## Cloud architecture

```text
Route 53 / Domain
   |
CloudFront
   |
S3 Frontend
   |
API Calls
   |
EC2/ECS Backend / Docker
   |
RDS MySQL
```

## Monitoring architecture

```text
Backend /metrics
Node Exporter
MySQL Exporter
   |
   v
Prometheus
   |
   v
Grafana Dashboards
```

## Main modules

- Customer signup/login
- Provider signup/login
- OTP verification
- Service booking
- Admin dashboard
- MySQL persistence
- Docker deployment
- GitHub Actions CI/CD
- Prometheus/Grafana monitoring
