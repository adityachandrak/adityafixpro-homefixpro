output "rds_address" {
  value = aws_db_instance.mysql.address
}

output "rds_database_name" {
  value = aws_db_instance.mysql.db_name
}

output "rds_endpoint" {
  value = aws_db_instance.mysql.endpoint
}
