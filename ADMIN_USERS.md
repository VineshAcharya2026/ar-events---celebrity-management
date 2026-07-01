# Admin Dashboard Login Credentials

**Login URL:** https://ar-events-celebrity-management.pages.dev/admin/login

Authentication uses **JWT** (no Firebase Console setup required).

> Change passwords in `shared/auth-config.ts` and redeploy. Set `JWT_SECRET` in Cloudflare Pages environment variables for production.

---

## User 1 — Super Admin (full dashboard)

| Field | Value |
|-------|-------|
| **Email** | `admin@arevents.vip` |
| **Username** | `admin` |
| **Password** | `AREvents@Admin1` |
| **Role** | Super Admin |
| **Dashboard access** | All tabs: Overview, Leads, Clients, Events, Vendors, Financials, Reports |

---

## User 2 — Sales Team (sales dashboard)

| Field | Value |
|-------|-------|
| **Email** | `sales@arevents.vip` |
| **Username** | `sales` |
| **Password** | `AREvents@Sales1` |
| **Role** | Sales Team |
| **Dashboard access** | Overview, Leads, Clients, Reports only |

---

## How it works

1. Login posts to `/api/auth/login` → returns a signed JWT (7-day expiry).
2. Token stored in browser; `/api/auth/me` validates on each session check.
3. CRM dashboard uses local demo data so it works without Firebase Auth.

## Add more users

Edit `shared/auth-config.ts` → `ADMIN_ACCOUNTS` array, then redeploy.

## Production security

Set `JWT_SECRET` in Cloudflare Pages → Settings → Environment variables.
