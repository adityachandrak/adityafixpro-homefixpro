variable "alb_sg_id" {
  type = string
}

variable "health_check_path" {
  default = "/api/health"
  type    = string
}

variable "project_name" {
  type = string
}

variable "public_subnet_ids" {
  type = list(string)
}

variable "vpc_id" {
  type = string
}
