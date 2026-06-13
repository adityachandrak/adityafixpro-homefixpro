# AWS Resources Used

## Region

- ap-south-1 Mumbai

## Services

### Frontend

- Amazon S3 for static website hosting
- Amazon CloudFront for CDN

### Backend

- Amazon EC2 / container runtime for Node.js backend
- Docker container deployment
- Security groups for HTTP, SSH, and backend API access

### Database

- Amazon RDS MySQL
- Private/security-group restricted access
- MySQL client validation from controlled access paths

### Container Registry

- Amazon ECR for Docker images

### CI/CD

- GitHub Actions for automated deployment

## Monitoring

- Prometheus
- Grafana
- Node Exporter
- MySQL Exporter
- Backend `/metrics` endpoint

## Security Practices

- Environment variables used for secrets
- `.env` files ignored
- `.pem` key ignored
- Terraform state ignored
- GitHub Actions secrets used for deployment
