output "ec2_instance_id" {
  value = aws_instance.app.id
}

output "ec2_private_key_path" {
  sensitive = true
  value     = local_sensitive_file.ec2_private_key.filename
}

output "ec2_public_dns" {
  value = aws_instance.app.public_dns
}

output "ec2_public_ip" {
  value = aws_instance.app.public_ip
}

output "ssh_command" {
  sensitive = true
  value     = "ssh -i ${local_sensitive_file.ec2_private_key.filename} ec2-user@${aws_instance.app.public_ip}"
}
