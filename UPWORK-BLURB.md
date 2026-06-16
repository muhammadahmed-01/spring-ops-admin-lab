# Upwork Portfolio Blurb

## Short version (paste into proposal)

You need a backend engineer who can ship the API first and add just enough UI for ops visibility, not a separate frontend rewrite.

This repo reuses my Spring Boot performance case study API and adds a thin React admin: one filter form, one orders table, one chart comparing live SQL counts to k6 p95. Nginx proxies `/api` to Spring Boot; no auth theater, no MERN stack.

**GitHub:** https://github.com/muhammadahmed-01/spring-ops-admin-lab

---

## Medium version (portfolio description)

Backend-heavy products still need a small admin surface: confirm health, filter orders, spot when a buggy ORM path is still deployed. I built this reference on top of my P1 Spring Boot performance lab (111 queries to 1, k6 p95 1,605 ms to 696 ms on the same seed).

The React layer is deliberately thin (~90% of behavior stays in Spring Boot + PostgreSQL). Filter params follow optional `@RequestParam` patterns from an internship ledger project (ProjectNeo); no code import, no React in that repo.

**What you get:** Docker Compose stack (postgres + API + nginx admin), measured chart data, honest scope boundaries.

**GitHub:** https://github.com/muhammadahmed-01/spring-ops-admin-lab

---

## Proposal hooks (pick one)

**Backend-first:**
"API ships first; admin is ops visibility only. Sample: spring-ops-admin-lab on top of my measured P1 ORM rescue repo."

**Risk reduction:**
"Run `docker compose up --build`, open :3000, verify health UP and the query-count chart before we scope your admin screens."

**Full-stack without MERN bait:**
"Spring Boot + PostgreSQL backend, thin Vite React admin, nginx proxy. No auth cosplay, no portfolio HTML page."
