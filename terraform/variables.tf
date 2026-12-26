variable "aws_region" {
  description = "AWS region to deploy the Weather Dashboard server"
  type        = string
  default     = "ap-south-1"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.small"
}

variable "key_name" {
  description = "Name of your existing AWS EC2 Key Pair (without .pem)"
  type        = string
  default     = "weather-key"
}