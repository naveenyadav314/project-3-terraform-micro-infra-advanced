
# Terraform-Powered Advanced Local Micro-Infrastructure Lab

## Overview
This project demonstrates **Infrastructure as Code (IaC)** using **Terraform** to provision and manage a complete **local micro-infrastructure** without relying on any cloud provider.  
The infrastructure runs entirely on the local machine using **Docker**, and serves an **interactive NGINX-based dashboard UI**.

This project is suitable for:
- DevOps / IaC demonstrations
- Local DevSecOps labs

---

## Technology Stack
- Terraform (Infrastructure as Code)
- Docker (Container Runtime)
- NGINX (Web Server)
- HTML, CSS, JavaScript (Interactive UI)
- Python (Infrastructure Validation)
- VS Code (Development Environment)

---

## Project Architecture
Terraform provisions:
- A Docker bridge network
- An NGINX container
- A mounted volume for UI files
- Health checks and restart policies

NGINX serves a modern interactive dashboard UI.

---

## Folder Structure
```
terraform-micro-infra-advanced/
│
├── terraform/
│   ├── provider.tf
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   ├── terraform.tfvars
│
├── ui/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── scripts/
│   ├── validate_infra.py
│   └── destroy.sh
│
├── requirements.txt
└── README.md
```

---

## Prerequisites
Ensure the following are installed:
- Docker Desktop (running)
- Terraform (v1.x or higher)
- Python 3.9+
- VS Code

Verify:
```bash
terraform --version
docker --version
python --version
```

---

## Setup Instructions

### 1. Clone or Download the Project
```bash
git clone https://github.com/naveenyadav314/project-3-terraform-micro-infra-advanced.git
cd terraform-micro-infra-advanced
```

### 2. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 3. Initialize Terraform
```bash
cd terraform
terraform init
```

### 4. Validate Configuration
```bash
terraform validate
```

### 5. Deploy Infrastructure
```bash
terraform apply
```
Type `yes` when prompted.

---

## Access the Application
Open your browser:
```
http://localhost:8080
```

You should see the **interactive Terraform IaC dashboard**.

---

## Infrastructure Validation (Python)
Run the validation script:
```bash
python scripts/validate_infra.py
```

Expected output:
```
Infrastructure is UP and UI is accessible
```

---

## Destroy Infrastructure
To safely remove all resources:
```bash
bash scripts/destroy.sh
```

This ensures no containers or networks are left running.

---

## Key Concepts Demonstrated
- Infrastructure as Code (IaC)
- Reproducible environments
- Automated provisioning
- Containerized micro-infrastructure
- Lifecycle management (apply & destroy)
- Separation of infrastructure and application layers

---

## Academic Value
This project demonstrates real-world DevOps practices without cloud dependency, making it ideal for:
- University submissions
- Practical IaC demonstrations
- DevOps interviews and portfolios

---

## License
This project is for educational and academic use.
