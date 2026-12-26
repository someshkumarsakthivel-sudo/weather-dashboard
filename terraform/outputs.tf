output "instance_id" {
  description = "EC2 Instance ID"
  value       = aws_instance.weather_server.id
}

output "public_ip" {
  description = "Public IPv4 address of the server"
  value       = aws_instance.weather_server.public_ip
}

output "frontend_url" {
  description = "Weather Dashboard URL"
  value       = "http://${aws_instance.weather_server.public_ip}:3000"
}

output "jenkins_url" {
  description = "Jenkins URL"
  value       = "http://${aws_instance.weather_server.public_ip}:8080"
}