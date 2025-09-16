# Deployment Plan: Notification System on AWS EC2 with Centralized Logging

## Architecture Overview

- **App EC2 Instance**: Hosts the notification system application, located in a public subnet.
- **RabbitMQ EC2 Instance**: Hosts RabbitMQ (and optionally Postgres), located in a private subnet.
- **Centralized Logging**: Use AWS CloudWatch for application and infrastructure logs.
- **Configuration Management**: Use Ansible for provisioning and setup.
- **Containerization**: Use Docker to deploy RabbitMQ and Postgres on the RabbitMQ EC2 instance.

---

## Steps

### 1. AWS Infrastructure Setup

- **VPC**: Create a new VPC with public and private subnets.
- **Security Groups**:
  - App Instance: Allow inbound HTTP/HTTPS/SSH from trusted sources.
  - RabbitMQ Instance: Allow inbound RabbitMQ and Postgres ports only from the App instance.
- **EC2 Instances**:
  - App Instance: Public subnet, Amazon Linux 2 or Ubuntu.
  - RabbitMQ Instance: Private subnet, Amazon Linux 2 or Ubuntu.

### 2. Ansible Playbooks

- **App Instance Playbook**:
  - Install Docker, Docker Compose, Node.js, and CloudWatch Agent.
  - Deploy the notification system application.
  - Configure CloudWatch Agent for centralized logging.

- **RabbitMQ Instance Playbook**:
  - Install Docker, Docker Compose, and CloudWatch Agent.
  - Deploy RabbitMQ and Postgres containers.
  - Configure CloudWatch Agent for container logs.

### 3. Docker Deployment

- **RabbitMQ & Postgres**:
  - Use Docker Compose to define RabbitMQ and Postgres services.
  - Persist data using EBS volumes or local storage.

### 4. CloudWatch Logging

- **App Logs**: Configure application to log to file and/or stdout.
- **CloudWatch Agent**: Collect logs from application and Docker containers, and push to CloudWatch Logs.

### 5. Networking & Security

- Ensure App instance can reach RabbitMQ and Postgres on the private instance.
- Restrict access to RabbitMQ and Postgres to only the App instance.

---

## Example Ansible Tasks

### App Instance

- Install Docker, Node.js, CloudWatch Agent.
- Deploy application (pull from Git, build, run).
- Configure CloudWatch Agent for `/var/log/app.log`.

### RabbitMQ Instance

- Install Docker, Docker Compose, CloudWatch Agent.
- Deploy RabbitMQ and Postgres using Docker Compose.
- Configure CloudWatch Agent for container logs.

---

## Example Docker Compose (RabbitMQ & Postgres)

```yaml
version: '3'
services:
  rabbitmq:
    image: rabbitmq:3-management
    ports:
      - "5672:5672"
      - "15672:15672"
    volumes:
      - rabbitmq_data:/var/lib/rabbitmq
  postgres:
    image: postgres:14
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
      POSTGRES_DB: notifications
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
volumes:
  rabbitmq_data:
  postgres_data:
```

---

## CloudWatch Agent Configuration

- Use the CloudWatch Agent to collect logs from:
  - Application log files
  - Docker container logs (RabbitMQ, Postgres)

---

## Summary Checklist

- [ ] Create VPC, subnets, security groups
- [ ] Launch EC2 instances (App: public, RabbitMQ: private)
- [ ] Write and run Ansible playbooks for provisioning
- [ ] Deploy RabbitMQ and Postgres with Docker Compose
- [ ] Deploy application on App instance
- [ ] Configure CloudWatch Agent for centralized logging
- [ ] Test connectivity and logging

---