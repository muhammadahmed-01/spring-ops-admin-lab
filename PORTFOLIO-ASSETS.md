# Portfolio Assets Pack

Upload these when pitching backend-heavy full-stack work on Upwork. Numbers trace to P1 k6 runs and live stats endpoints.

---

## Upwork Portfolio Title

**Spring Boot API + Thin React Admin | 111 Queries to 1 | Ops Dashboard in Docker**

Alternative (shorter):

**Backend-First Full Stack: Spring API + One-Page React Ops UI**

---

## Upwork Portfolio Description

Clients ask for "full stack" but really need the API fixed first and a small admin to prove it. This piece reuses my P1 ORM performance lab and adds one filter form, one orders table, and one chart (live SQL counts vs k6 p95).

Measured on the shared seed: **111 queries/request down to 1**; k6 p95 **1,605 ms vs 696 ms**. Docker Compose: postgres + Spring API + nginx React admin on port 3000.

---

## Images to Upload (Order)

| Order | File | Caption for Upwork |
|-------|------|-------------------|
| 1 | `docs/screenshots/admin-dashboard.png` | Ops admin: health UP, query chart, filtered orders table |
| 2 | `docs/screenshots/query-chart.png` | Live stats vs k6 p95: buggy 111 queries, fixed 1 |
| 3 | P1 `docs/images/query-count-comparison.png` | Root cause proof from the underlying API case study |

Capture screenshots after `docker compose up --build` at http://localhost:3000.

---

## GitHub About Text

Thin React admin on Spring Boot orders API. One filter, one table, one chart. Reuses P1 perf lab (111 queries to 1). nginx proxy, Docker Compose.

**Repository:** https://github.com/muhammadahmed-01/spring-ops-admin-lab

---

## Related Files

| File | Use |
|------|-----|
| `UPWORK-BLURB.md` | Proposal paste block |
| `../spring-perf-rescue-lab` | Underlying API + k6 benchmarks |
| `docs/screenshots/` | Capture targets for Upwork uploads |

---

## Excluded artifacts (never add)

- `docs/portfolio-preview.html` — use README, `docs/screenshots/`, and this file instead
