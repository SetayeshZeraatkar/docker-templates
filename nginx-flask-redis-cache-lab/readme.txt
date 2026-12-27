Nginx Flask Redis Cache Lab

Project Overview

A containerized web application using Nginx as a Reverse Proxy, Flask as the backend application, and Redis as an In-Memory Cache Database.

Architecture

Client
  |
  v
Nginx (Reverse Proxy)
  |
  v
Flask (Python Application)
  |
  v
Redis (Cache Database)

Services

Service| Image / Build| Internal Port
Nginx| nginx:latest| 80
Flask| Custom Dockerfile (python:3.12)| 5000
Redis| redis:7-alpine| 6379

Features

- Nginx Reverse Proxy configuration.
- Flask REST endpoints.
- Redis integration for visit counting.
- Docker Compose orchestration.
- Healthchecks for Flask and Redis.
- Persistent Redis data using Named Volume.
- Service dependency management.

Project Structure

nginx-flask-redis-cache-lab/
├── compose.yml
├── nginx.conf
├── README.md
└── app/
    ├── Dockerfile
    ├── app.py
    └── requirements.txt

Configuration

Nginx

Nginx listens on port 80 and forwards incoming requests to the Flask application.

Flask

- Base Image: python:3.12
- Application Port: 5000
- Redis Host: cache
- Redis Port: 6379

Redis

- Image: redis:7-alpine
- Internal Port: 6379
- Persistent Storage: redis-data

Port Mapping

Host Port| Container Port| Service
8080| 80| Nginx

Deployment

Build and start all services:

docker compose up -d --build

Check running containers:

docker compose ps

View service logs:

docker compose logs -f

Stop services:

docker compose down

Stop services and remove volumes:

docker compose down -v

Testing

Access the application:

curl http://localhost:8080

Expected response:

{
  "message": "Welcome to Nginx + Flask + Redis!",
  "visits": 1
}

Each new request increments the visit counter stored in Redis.

Healthcheck endpoint:

curl http://localhost:8080/health

Expected response:

{
  "status": "healthy"
}

Technologies

- Docker
- Docker Compose
- Nginx
- Python 3.12
- Flask
- Redis
