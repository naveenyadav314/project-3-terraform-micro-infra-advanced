variable "container_name" {
  description = "NGINX container name"
  default     = "iac_nginx_dashboard"
}

variable "host_port" {
  description = "Port exposed on localhost"
  default     = 8080
}
