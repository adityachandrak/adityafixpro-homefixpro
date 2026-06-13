# Deployment Guide

## Frontend deployment

1. Build frontend

```bash
pnpm --filter @adityafixpro/frontend install
pnpm --filter @adityafixpro/frontend build
```

2. Upload build output to S3.
3. Invalidate CloudFront cache.

## Backend deployment

1. Build Docker image

```bash
docker build -t homefixpro-backend apps/backend
```

2. Push image to ECR

```bash
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com
docker tag homefixpro-backend:latest <ECR_REPO_URI>:latest
docker push <ECR_REPO_URI>:latest
```

3. Deploy container

```bash
docker pull <ECR_REPO_URI>:latest
docker stop homefixpro-backend || true
docker rm homefixpro-backend || true
docker run -d --name homefixpro-backend -p 5001:5001 --env-file .env <ECR_REPO_URI>:latest
```

## Database deployment

- Create RDS MySQL
- Configure security group
- Import schema
- Validate table data

## CI/CD

GitHub Actions automates frontend and backend deployment.
