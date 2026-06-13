module "networking" {
  source = "./modules/networking"

  aws_region   = var.aws_region
  project_name = var.project_name
}

module "security" {
  source = "./modules/security"

  grafana_cidr    = var.grafana_cidr
  project_name    = var.project_name
  public_api_cidr = var.public_api_cidr
  ssh_cidr        = var.ssh_cidr
  vpc_id          = module.networking.vpc_id
}

module "ecr" {
  source = "./modules/ecr"

  project_name = var.project_name
}

module "ec2" {
  source = "./modules/ec2"

  ec2_instance_type = var.ec2_instance_type
  ec2_sg_id         = module.security.ec2_sg_id
  project_name      = var.project_name
  public_subnet_id  = module.networking.public_subnet_1_id
}

module "rds" {
  source = "./modules/rds"

  db_name            = var.db_name
  db_password        = var.db_password
  db_username        = var.db_username
  private_subnet_ids = module.networking.private_subnet_ids
  project_name       = var.project_name
  rds_instance_class = var.rds_instance_class
  rds_sg_id          = module.security.rds_sg_id
}

module "alb" {
  source = "./modules/alb"

  alb_sg_id         = module.security.alb_sg_id
  project_name      = var.project_name
  public_subnet_ids = module.networking.public_subnet_ids
  vpc_id            = module.networking.vpc_id
}

module "ecs" {
  source = "./modules/ecs"

  aws_region        = var.aws_region
  backend_image     = "${module.ecr.backend_ecr_url}:latest"
  db_host           = module.rds.rds_address
  db_name           = var.db_name
  db_password       = var.db_password
  db_user           = var.db_username
  ecs_sg_id         = module.security.ecs_sg_id
  frontend_url      = "https://${module.frontend.cloudfront_url}"
  jwt_secret        = var.jwt_secret
  project_name      = var.project_name
  public_subnet_ids = module.networking.public_subnet_ids
  target_group_arn  = module.alb.target_group_arn

  depends_on = [module.alb]
}

module "frontend" {
  source = "./modules/frontend"

  api_origin_domain_name = module.alb.alb_dns_name
  project_name           = var.project_name
}
