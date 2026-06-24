# Deployment Checklist

## Cloudflare Pages (manual)

1. Push changes to `main` on GitHub.
2. Open **Cloudflare Dashboard → Workers & Pages → your project**.
3. Build settings:
   - **Build command:** `npm run build:pages`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node version:** `20`
4. Trigger **Retry deployment** or wait for auto-deploy on push.

## Firebase Firestore rules

Public lead forms require updated rules in this repo (`firestore.rules`).

1. Open [Firebase Console](https://console.firebase.google.com) → your project → **Firestore Database → Rules**.
2. Paste the contents of `firestore.rules` from this repo.
3. Click **Publish**.

## Post-deploy smoke test

- [ ] Home, About, Services, Contact load without section overlap (mobile + desktop)
- [ ] Submit a test lead from Contact or Booking — appears in admin **Leads** tab
- [ ] Blog newsletter subscribe succeeds
- [ ] Admin login with Firebase credentials works
- [ ] Lead conversion creates client + event with matching IDs (`e-{leadId}`)
