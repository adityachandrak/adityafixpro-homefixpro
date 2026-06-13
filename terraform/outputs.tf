output "vpc_id" {
  value = module.networking.vpc_id
}

output "ec2_public_ip" {
  value = module.ec2.ec2_public_ip
}

output "ec2_instance_id" {
  value = module.ec2.ec2_instance_id
}

output "ec2_private_key_path" {
  value     = module.ec2.ec2_private_key_path
  sensitive = true
}

output "backend_ecr_url" {
  value = module.ecr.backend_ecr_url
}

output "frontend_ecr_url" {
  value = module.ecr.frontend_ecr_url
}

output "rds_endpoint" {
  value = module.rds.rds_endpoint
}

output "rds_address" {
  value = module.rds.rds_address
}

output "s3_bucket_name" {
  value = module.frontend.s3_bucket_name
}

output "cloudfront_url" {
  value = module.frontend.cloudfront_url
}

output "cloudfront_distribution_id" {
  value = module.frontend.cloudfront_distribution_id
}

output "backend_alb_dns_name" {
  value = module.alb.alb_dns_name
}

output "backend_alb_arn" {
  value = module.alb.alb_arn
}

output "backend_target_group_arn" {
  value = module.alb.target_group_arn
}

output "ecs_cluster_name" {
  value = module.ecs.ecs_cluster_name
}

output "ecs_service_name" {
  value = module.ecs.ecs_service_name
}

output "ecs_backend_log_group" {
  value = module.ecs.backend_log_group
}

output "ssh_command" {
  value     = module.ec2.ssh_command
  sensitive = true
}
