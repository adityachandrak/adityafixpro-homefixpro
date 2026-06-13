variable "db_name" {
  type = string
}

variable "db_password" {
  sensitive = true
  type      = string
}

variable "db_username" {
  type = string
}

variable "private_subnet_ids" {
  type = list(string)
}

variable "project_name" {
  type = string
}

variable "rds_instance_class" {
  type = string
}

variable "rds_sg_id" {
  type = string
}
