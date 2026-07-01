# Deployment Checklist

## Cloudflare Pages

1. Push changes to `main` on GitHub, or deploy locally:
   ```bash
   npm run build:pages
   wrangler pages deploy dist --project-name=ar-events-celebrity-management
   ```
2. Build settings (if using Git integration):
   - **Build command:** `npm run build:pages`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node version:** `20`

SPA routing is handled by `public/_redirects` (`/* /index.html 200`).

### Custom domain (`areventz.in`)

Pages project: `ar-events-celebrity-management`  
Production URL: `https://ar-events-celebrity-management.pages.dev`

Custom domains attached to the Pages project:
- `areventz.in`
- `www.areventz.in`

**DNS (in the Cloudflare account that owns the `areventz.in` zone):**

| Type | Name | Target | Proxy |
|------|------|--------|-------|
| CNAME | `@` | `ar-events-celebrity-management.pages.dev` | Proxied (orange cloud) |
| CNAME | `www` | `ar-events-celebrity-management.pages.dev` | Proxied (orange cloud) |

Delete any existing **A** record on `@` before adding the CNAME. Keep mail/cPanel subdomains (`mail`, `webmail`, `cpanel`, etc.) as they are.

Pages custom-domain status should change from **Pending** → **Active** within a few minutes after DNS is correct.

## Firebase — public site (lead forms)

Project: `gen-lang-client-0389822215`  
Named database: `ai-studio-areventscelebrit-63517aa0-6412-4247-b1c5-b7a159ed2d41`

1. Open [Firebase Console](https://console.firebase.google.com) → project → **Firestore Database**.
2. Select the **named database** above (not `(default)`).
3. Go to **Rules** → paste `firestore.rules` from this repo → **Publish**.

Or with Firebase CLI (when project access is available):
```bash
firebase deploy --only firestore:rules
```

## Firebase — admin login & dashboard

Admin login uses **JWT authentication** via Cloudflare Pages Functions (`/api/auth/login`, `/api/auth/me`). No Firebase Console email/password setup is required.

### 1. JWT secret (production)
**Cloudflare Pages → Settings → Environment variables** — add:
- `JWT_SECRET` — long random string (e.g. 32+ chars). Required for production; dev uses a default if unset.

### 2. Authorized domains (public lead forms only)
If using Firebase for public lead capture, add your Pages domain under **Authentication → Authorized domains**.

### 3. Admin users

**Dashboard accounts** (see `ADMIN_USERS.md`):

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `admin@arevents.vip` | `AREvents@Admin1` |
| Sales Team | `sales@arevents.vip` | `AREvents@Sales1` |

Login at `/admin/login` with email or short username (`admin`, `sales`).

JWT sessions last 7 days. Admin CRM data runs in browser local storage (demo mode) so the dashboard works without Firebase Auth.

| Field | Value |
|-------|-------|
| Collection | `admins` |
| Document ID | Firebase Auth `uid` |
| `name` | Display name |
| `email` | User email |
| `role` | `Super Admin` \| `Event Manager` \| `Sales Team` \| `Accounts Team` \| `Read-Only User` |
| `status` | `active` |
| `createdAt` | ISO timestamp |

### 4. Role-based modules (UI)

| Role | Tabs |
|------|------|
| Super Admin | All |
| Event Manager | Overview, Events, Vendors, Clients, Reports |
| Sales Team | Overview, Leads, Clients, Reports |
| Accounts Team | Overview, Financials, Clients, Reports |
| Read-Only User | All tabs, view-only |

### 5. Google OAuth (if Google sign-in fails)
Google Cloud Console → OAuth client → **Authorized JavaScript origins**:
- `https://ar-events-celebrity-management.pages.dev`
- `https://areventz.in`
- `https://www.areventz.in`

## Post-deploy smoke test

**Public site**
- [ ] Home, About, Services, Contact load (mobile + desktop)
- [ ] Submit test lead from Contact or Booking — appears in admin **Leads**
- [ ] Blog newsletter subscribe works

**Admin**
- [ ] `/admin/login` loads without public navbar/footer/popup
- [ ] Sign in as `videshvj@gmail.com` → dashboard with Super Admin badge
- [ ] Role-restricted user sees only allowed sidebar tabs
- [ ] Read-Only User cannot edit records
- [ ] Sign out redirects to `/admin/login`
- [ ] Super Admin can use **Seed Demo CRM Data** on Overview (optional)

