output "web_server_public_ip" {
  description = "The public IP address of the web server"
  value       =  aws_instance.web.public_ip
}

output "data_source_public_ip" {
    description = "The public IP address of the data source server"
    value       = aws_instance.datasource.public_ip
}

output "data_source_private_ip" {
    description = "The private IP address of the data source server"
    value       = aws_instance.datasource.private_ip
}