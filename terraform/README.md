# Terraform Infrastructure

Terraform was used to provision AWS infrastructure for HomeFixPro.

## AWS resources

- VPC
- Public/private subnets
- Security groups
- EC2 instance
- RDS MySQL database
- S3 bucket for frontend
- CloudFront distribution
- ECR repository

## Commands

Initialize Terraform:

```bash
terraform init
```

Preview changes:

```bash
terraform plan
```

Apply infrastructure:

```bash
terraform apply
```

Destroy infrastructure:

```bash
terraform destroy
```

## Security note

Real files such as `terraform.tfvars`, `.pem`, and `terraform.tfstate` are excluded from GitHub.
