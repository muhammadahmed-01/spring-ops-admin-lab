# Spring Ops Admin Lab: Thin React UI on a Spring Boot API

Most backend-heavy products still need a small admin surface: filter a list, spot a regression, confirm health. This repo wraps the [P1 performance rescue API](../spring-perf-rescue-lab) with a **thin React admin** (one filter form, one table, one chart). **Backend owns ~90% of the behavior**; the frontend is operational visibility only.

Filter parameter patterns follow the same optional `@RequestParam` style I used on an internship project (ProjectNeo ledger filters). No code was imported from that repo, and ProjectNeo has no React UI.

---

## What you get

| Surface | Purpose |
|---------|---------|
| Filter form | Toggle buggy vs fixed query path, customer search, status, date range |
| Orders table | Rows from `/api/orders/search` on the selected path |
| Chart | Live SQL query count (stats endpoints) vs k6 p95 from P1 benchmark JSON |

Measured P1 numbers (same seed, 100 VUs, 100k iterations): **111 queries/request (buggy) vs 1 (fixed)**; k6 p95 **1,605 ms vs 696 ms** ([source](../spring-perf-rescue-lab/load/results/)).

---

## Run locally

```bash
cd spring-ops-admin-lab
docker compose up --build
```

Open **http://localhost:3002**. Nginx proxies `/api` and `/actuator` to the Spring API container (no CORS setup required).

**Port note:** Admin UI is on `:3002` (avoids conflict with Grafana defaults on `:3000` and P3 Grafana on `:3001`). The Spring API inside Compose is not published on the host; only the admin nginx port is exposed.

Health check:

```bash
curl http://localhost:3002/actuator/health
```

---

## Stack

| Layer | Tech |
|-------|------|
| API | Reuses `../spring-perf-rescue-lab` (Spring Boot 3.2, PostgreSQL 16) |
| Admin | Vite + React + TypeScript + Recharts |
| Compose | postgres + api + admin (nginx reverse proxy) |

No auth, no MERN stack, no `portfolio-preview.html`.

---

## Documentation

| Resource | Path |
|----------|------|
| Upwork blurb | [UPWORK-BLURB.md](UPWORK-BLURB.md) |
| Portfolio assets | [PORTFOLIO-ASSETS.md](PORTFOLIO-ASSETS.md) |
| Screenshot folder | [docs/screenshots/](docs/screenshots/) |
| P1 performance case study | [../spring-perf-rescue-lab](../spring-perf-rescue-lab) |

---

## API endpoints used by the admin

| Endpoint | Purpose |
|----------|---------|
| `GET /api/orders/search?mode=&customer=&status=&fromDate=&toDate=` | Filtered order list |
| `GET /api/orders/stats/buggy` | Live query count (buggy path) |
| `GET /api/orders/stats/fixed` | Live query count (fixed path) |
| `GET /actuator/health` | Health badge in header |

---

## Honest scope note

This is a portfolio reference, not a production admin product. The React layer stays intentionally small so reviewers can focus on the Spring API and measured performance work in [P1 spring-perf-rescue-lab](https://github.com/muhammadahmed-01/spring-perf-rescue-lab).

---

## Proposal hook

"API ships first; admin is ops visibility only. Run `docker compose up --build`, open :3002, verify health and the query-count chart: https://github.com/muhammadahmed-01/spring-ops-admin-lab"
