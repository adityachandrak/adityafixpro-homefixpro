resource "aws_db_subnet_group" "main" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = var.private_subnet_ids

  tags = {
    Name = "${var.project_name}-db-subnet-group"
  }
}

resource "aws_db_instance" "mysql" {
  allocated_storage      = 20
  db_name                = var.db_name
  db_subnet_group_name   = aws_db_subnet_group.main.name
  deletion_protection    = false
  engine                 = "mysql"
  engine_version         = "8.0"
  identifier             = "${var.project_name}-mysql"
  instance_class         = var.rds_instance_class
  password               = var.db_password
  port                   = 3306
  publicly_accessible    = false
  skip_final_snapshot    = true
  storage_type           = "gp3"
  username               = var.db_username
  vpc_security_group_ids = [var.rds_sg_id]

  tags = {
    Name = "${var.project_name}-mysql"
  }
}
