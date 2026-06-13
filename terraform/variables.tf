variable "aws_region" {
  description = "AWS region for the application infrastructure."
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Project name used as a prefix for AWS resources."
  type        = string
  default     = "adityafixpro"
}

variable "ssh_cidr" {
  description = "CIDR allowed to SSH into EC2. Use your public IP with /32."
  type        = string
}

variable "grafana_cidr" {
  description = "CIDR allowed to access Grafana on EC2. Use your public IP with /32."
  type        = string
}

variable "public_api_cidr" {
  description = "CIDR allowed to access the public backend ALB."
  type        = string
  default     = "0.0.0.0/0"
}

variable "db_name" {
  description = "Application MySQL database name."
  type        = string
  default     = "homefixpro"
}

variable "db_username" {
  description = "RDS MySQL master username."
  type        = string
  default     = "homefixadmin"
}

variable "db_password" {
  description = "RDS MySQL master password."
  type        = string
  sensitive   = true
}

variable "ec2_instance_type" {
  description = "EC2 instance type for the backend host."
  type        = string
  default     = "t4g.micro"
}

variable "rds_instance_class" {
  description = "RDS instance class for MySQL."
  type        = string
  default     = "db.t3.micro"
}

variable "jwt_secret" {
  description = "JWT secret used by the backend."
  type        = string
  sensitive   = true
}
