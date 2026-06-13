# GitHub Actions CI/CD

This project uses GitHub Actions for deployment automation.

## Workflows

### Frontend Deployment

- Trigger: push to `main` or manual dispatch
- Build frontend
- Upload build files to S3
- Invalidate CloudFront cache

### Backend Deployment

- Trigger: push to `main` or manual dispatch
- Build backend Docker image
- Push image to Amazon ECR
- Deploy backend container on the compute runtime

### Database Migration

- Trigger: manual workflow dispatch
- Connect to database
- Run migration scripts
- Validate migration status

## Secrets Used

Stored in GitHub Actions secrets:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `EC2_HOST`
- `EC2_USER`
- `EC2_SSH_KEY`
- `ECR_REPOSITORY`
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`

Actual secret values are not stored in the repository.
