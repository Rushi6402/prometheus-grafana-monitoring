# Server Monitoring with Prometheus and Grafana

## Stack
Nginx, Node.js, Prometheus, Grafana, Loki, Alloy, Node Exporter, Nginx Exporter

## Features
- System, Nginx and app metrics
- Grafana dashboards and users
- Alert rules, recording rules, Slack notifications
- Log collection with Loki
- Docker service discovery
- Custom site exporter

## Run
1. Create `.env` with `GRAFANA_PASSWORD` and `DOCKER_GID`
2. `docker compose up -d --build`
3. Grafana: http://localhost:3000
4. Prometheus: http://localhost:9090
