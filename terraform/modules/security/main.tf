resource "aws_security_group" "ec2" {
  description = "Allow SSH, HTTP, and backend API traffic"
  name        = "${var.project_name}-ec2-sg"
  vpc_id      = var.vpc_id

  ingress {
    cidr_blocks = [var.ssh_cidr]
    description = "SSH from current admin IP"
    from_port   = 22
    protocol    = "tcp"
    to_port     = 22
  }

  ingress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "HTTP"
    from_port   = 80
    protocol    = "tcp"
    to_port     = 80
  }

  ingress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "Backend API"
    from_port   = 5055
    protocol    = "tcp"
    to_port     = 5055
  }

  ingress {
    cidr_blocks = [var.grafana_cidr]
    from_port   = 3001
    protocol    = "tcp"
    to_port     = 3001
  }

  egress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound"
    from_port   = 0
    protocol    = "-1"
    to_port     = 0
  }

  tags = {
    Name = "${var.project_name}-ec2-sg"
  }
}

resource "aws_security_group" "rds" {
  description = "Allow MySQL from EC2 only"
  name        = "${var.project_name}-rds-sg"
  vpc_id      = var.vpc_id

  ingress {
    description     = "MySQL from backend compute"
    from_port       = 3306
    protocol        = "tcp"
    security_groups = [aws_security_group.ec2.id, aws_security_group.ecs.id]
    to_port         = 3306
  }

  egress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound"
    from_port   = 0
    protocol    = "-1"
    to_port     = 0
  }

  tags = {
    Name = "${var.project_name}-rds-sg"
  }
}

resource "aws_security_group" "alb" {
  description = "Allow HTTP traffic to backend ALB"
  name        = "${var.project_name}-alb-sg"
  vpc_id      = var.vpc_id

  ingress {
    cidr_blocks = [var.public_api_cidr]
    description = "HTTP API traffic"
    from_port   = 80
    protocol    = "tcp"
    to_port     = 80
  }

  egress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound"
    from_port   = 0
    protocol    = "-1"
    to_port     = 0
  }

  tags = {
    Name = "${var.project_name}-alb-sg"
  }
}

resource "aws_security_group" "ecs" {
  description = "Allow backend traffic from ALB to ECS tasks"
  name        = "${var.project_name}-ecs-sg"
  vpc_id      = var.vpc_id

  ingress {
    description     = "Backend API from ALB"
    from_port       = 5055
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
    to_port         = 5055
  }

  egress {
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound"
    from_port   = 0
    protocol    = "-1"
    to_port     = 0
  }

  tags = {
    Name = "${var.project_name}-ecs-sg"
  }
}
