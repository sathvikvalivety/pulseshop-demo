# PulseShop — Authorized Security Demo Storefront (Vercel-Ready)

Next.js Pages Router demo target built for **SecureForge** live and static validation.

> **Synthetic Data Only.** All accounts, orders, tokens, secrets, and fixture responses are fake. No real database, shell execution, filesystem reads, or outbound SSRF requests exist.

## Deploy to Vercel
1. Push this folder (`workspace/pulseshop/`) to a GitHub repository.
2. Import the repo into Vercel (Framework Preset: **Next.js**, default build `npm run build`).
3. Optional env var: `ENABLE_DEMO_FIXTURES=true` (set to `false` after your demo to harden reflected/simulated responses).

## Demo Credentials
- `demo` / `demo123` (or `admin` / `admin`) on `/login`.

## Quick Smoke Tests
- `GET /api/health` → `200 OK`
- `GET /api/me` → `401 Unauthorized` (baseline auth control gate)
- `GET /api/admin` → `200 OK` (unauthenticated exposure demo)
- `GET /search?q=<script>alert(1)</script>` → `403 Forbidden` (edge WAF demo)
- `GET /search?q=%253Cscript%253Ealert(1)%253C/script%253E` → `200 OK` (double-encoding bypass)
- `GET /.well-known/jwks.json` → `200 OK`
