variable "aws_region" {
  type = string
}

variable "backend_image" {
  type = string
}

variable "container_port" {
  default = 5055
  type    = number
}

variable "db_host" {
  type = string
}

variable "db_name" {
  type = string
}

variable "db_password" {
  sensitive = true
  type      = string
}

variable "db_user" {
  type = string
}

variable "ecs_sg_id" {
  type = string
}

variable "frontend_url" {
  type = string
}

variable "jwt_secret" {
  sensitive = true
  type      = string
}

variable "project_name" {
  type = string
}

variable "public_subnet_ids" {
  type = list(string)
}

variable "target_group_arn" {
  type = string
}
