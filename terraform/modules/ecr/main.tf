resource "aws_ecr_repository" "backend" {
  force_delete         = true
  image_tag_mutability = "MUTABLE"
  name                 = "${var.project_name}-backend"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name = "${var.project_name}-backend-ecr"
  }
}

resource "aws_ecr_repository" "frontend" {
  force_delete         = true
  image_tag_mutability = "MUTABLE"
  name                 = "${var.project_name}-frontend"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name = "${var.project_name}-frontend-ecr"
  }
}
