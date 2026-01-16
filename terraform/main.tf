resource "docker_network" "iac_network" {
  name = "iac_bridge_network"
}

resource "docker_image" "nginx" {
  name = "nginx:latest"
}

resource "docker_container" "nginx_ui" {
  name  = var.container_name
  image = docker_image.nginx.name

  ports {
    internal = 80
    external = var.host_port
  }

  volumes {
    host_path      = "${path.cwd}/../ui"
    container_path = "/usr/share/nginx/html"
  }

  healthcheck {
    test     = ["CMD", "curl", "-f", "http://localhost"]
    interval = "30s"
    timeout  = "5s"
    retries  = 3
  }

  networks_advanced {
    name = docker_network.iac_network.name
  }

  restart = "unless-stopped"
}
