# Server Monitoring with Prometheus and Grafana

Monitoring stack for a Node.js app behind Nginx, run with Docker Compose on Ubuntu.

## Architecture

```mermaid
flowchart LR
    User([User]) --> Nginx --> App[Node.js app]

    Node[Node Exporter] --> Prom[Prometheus]
    NginxExp[Nginx Exporter] --> Prom
    App --> Prom
    App2[app2] --> Prom
    SiteExp[Site Exporter] --> Prom

    Nginx -. stub_status .-> NginxExp
    SiteExp -. health check .-> Nginx

    Docker[(Container logs)] --> Alloy --> Loki

    Prom --> Grafana
    Loki --> Grafana
    Grafana -- alerts --> Slack
```

Arrows between exporters and Prometheus show the direction of the data. Prometheus pulls (scrapes) the metrics.

## Features

- System, Nginx and application metrics
- Custom exporter for site status and response time
- Docker service discovery
- Recording and alert rules in Prometheus
- Grafana alert to Slack when the app is down
- Log collection with Loki and Alloy
- Grafana users with a Viewer role

## Run

1. Create `.env`:

   ```bash
   echo "GRAFANA_PASSWORD=change-me" > .env
   echo "DOCKER_GID=$(getent group docker | cut -d: -f3)" >> .env
   ```

2. Start the stack:

   ```bash
   docker compose up -d --build
   ```

3. In Grafana, add the data sources `http://prometheus:9090` and `http://loki:3100`.
4. Import dashboards `1860` (Node Exporter) and `12708` (Nginx).
5. Add the Slack contact point and the `App down` alert rule.

| Service | URL |
|---|---|
| App | http://localhost |
| Grafana | http://localhost:3000 |
| Prometheus | http://localhost:9090 |

## Screenshots

### Prometheus targets
![Prometheus targets](screenshots/02-prometheus-targets.png)

### System dashboard
![System dashboard](screenshots/04-node-dashboard.png)

### Application dashboard
![Application dashboard](screenshots/06-app-dashboard.png)

### Slack alert
![Slack alert](screenshots/08-slack-alert.png)

### Logs in Loki
![Loki logs](screenshots/09-loki-logs.png)
