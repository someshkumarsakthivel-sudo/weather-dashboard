Cloud-Native Weather Dashboard (CI/CD, IaC & Monitoring)

Overview:

A full-stack MERN (MongoDB, Express, React, Node.js) Weather Dashboard deployed on AWS EC2 (Ubuntu, t3.small) following modern DevOps and cloud-native practices. The application is fully containerized with Docker Compose, provisioned using Terraform (Infrastructure as Code), served behind an Nginx reverse proxy, automated with a GitHub + Jenkins CI/CD pipeline, scanned for vulnerabilities using Trivy, and monitored in real time with Prometheus, Node Exporter, and Grafana.

Architecture:

Infrastructure (Terraform IaC): Provisions the AWS EC2 instance (t3.small, Ubuntu) and Security Groups with validated configuration files.

Containerization (Docker & Docker Compose): Runs the frontend, backend API, and Nginx services in isolated containers.

Reverse Proxy (Nginx): Routes /api requests internally to the backend container—eliminating hardcoded public IPs and simplifying CORS/networking.

CI/CD Pipeline (GitHub & Jenkins): Automates Docker image builds, Trivy vulnerability scanning, Docker Hub pushes, and container redeployment on AWS EC2.

Monitoring & Observability: Prometheus scrapes system metrics from Node Exporter and visualizes real-time CPU, memory, and network usage in Grafana.

Tech Stack:

Application: MongoDB Atlas, Express.js, React.js, Node.js (MERN)

Cloud & IaC: AWS EC2 (Ubuntu, t3.small), Security Groups, Terraform

Containerization & Proxy: Docker, Docker Compose, Nginx

CI/CD & Security: GitHub, Jenkins, Docker Hub, Trivy

Monitoring: Prometheus, Node Exporter, Grafana

Features:

Real-time weather data lookup via a responsive React frontend and Node/Express backend.

Containerized multi-service deployment using Docker Compose.

Internal /api routing through Nginx reverse proxy with no hardcoded public IPs.

Automated CI/CD pipeline with integrated Trivy image security scanning.

Infrastructure provisioned and managed cleanly via Terraform.

Live EC2 server monitoring dashboards (CPU, memory, network) in Grafana.

Getting Started

Prerequisites

AWS Account & IAM credentials configured

Terraform (>= 1.x)

Docker & Docker Compose

Git & GitHub repository

Jenkins server with Docker & Trivy installed

1. Clone the Repository

git clone https://github.com/someshkumarsakthivel-sudo/<your-repo-name>.git
cd <your-repo-name>


2. Provision Infrastructure with Terraform

cd terraform
terraform init
terraform validate
terraform plan
terraform apply -auto-approve


3. Run Locally with Docker Compose

Create a .env file with your required variables (e.g., Weather API key, MongoDB connection URI), then run:

docker compose up -d --build


Access the application through your browser at http://localhost (or your EC2 public IP).

CI/CD Pipeline Flow

Code Push: Developer pushes changes to GitHub.

Build: Jenkins pulls the latest code and builds Docker images.

Security Scan: Trivy scans the built images for known vulnerabilities.

Push: Clean images are pushed to Docker Hub.

Deploy: Jenkins deploys/restarts the updated containers on the AWS EC2 instance via Docker Compose.

Monitoring Stack

Node Exporter: Exposes host-level hardware and OS metrics from the EC2 instance.

Prometheus: Scrapes and stores time-series metrics.

Grafana: Visualizes real-time CPU, memory, and network dashboards.

Author

Someshkumar Sakthivel

GitHub: github.com/someshkumarsakthivel-sudo

LinkedIn: linkedin.com/in/someshkumar01

Email: someshkumarsakthivel@gmail.com
