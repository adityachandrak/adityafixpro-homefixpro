# Docker Setup

This project uses Docker for running services consistently across local and cloud environments.

## Services

- Frontend
- Backend API
- OTP service
- MySQL for local development
- Prometheus and Grafana for monitoring

## Common commands

Build containers:

```bash
docker compose build
```

Start containers:

```bash
docker compose up -d
```

Check containers:

```bash
docker ps
```

View logs:

```bash
docker compose logs -f
```

Stop containers:

```bash
docker compose down
```
