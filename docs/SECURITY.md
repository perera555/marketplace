# Security

## In place (Phase A)

- Security headers on all routes (`next.config.ts`): `X-Content-Type-Options`, `X-Frame-Options: DENY`,
  `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`; `X-Powered-By` disabled.
- **No downloads exist yet.** The site has no download links, routes or package files, so nothing
  can be downloaded with or without payment.
- Build guard `scripts/check-public-assets.mjs` (runs before every `npm run build`, locally and on
  Vercel) fails the build if a package/archive/secret file (`.zip`, `.rar`, `.7z`, `.exe`, `.sql`,
  `.env`, `.pem`, …) or any file over 5 MB is placed in `public/`, because everything in `public/`
  is downloadable by anyone.
- No secrets in the repository; `.env*` ignored except `.env.example` (placeholders only).
- No forms, accounts or data collection yet.
- `robots.txt` excludes future private areas (`/admin`, `/dashboard`, `/api`, `/checkout`).
  This is not access control; those routes must enforce server-side authorisation.

## In place (Phase B/D/E/H foundations)

- Better Auth email/password; passwords hashed by the library (scrypt); HTTP-only cookies, `Secure`
  in production; 7-day sessions.
- Rate limits stored in the database: sign-in 5/min, sign-up 3/min per IP.
- `role` is never accepted from the client (`input: false`); admin only via `npm run admin:promote`
  run locally with database access. Tested: sign-up with `"role":"ADMIN"` stays CUSTOMER.
- Every admin page and server action calls `requireAdmin()`; customer pages scope every query by the
  signed-in user's id.
- Downloads (`/api/downloads/[licenceId]`): checked server-side for session, ownership, active licence
  and PAID order; logged; redirect to a 5-minute R2 signed URL. Another user's licence id returns 404.
- Mark-paid requires an explicit "verified in bank account" confirmation and runs in a transaction that
  is safe to repeat (one licence per order, enforced by a unique constraint).
- Audit log for order requested/invoiced/paid/cancelled, licence revoked, package added, admin promotion.

Known gaps: no email verification or password reset yet (needs an email provider, Phase K); no
account deletion yet.

## Required in later phases

- Maintained auth library and password hashing; secure, HTTP-only session cookies (B).
- Role-based authorisation checked server-side on every admin route, server action and API route (B/E).
- Ownership checks: customers can only read their own orders, invoices, licences and downloads (D).
- Input validation and rate limiting on all mutations (B onward).
- Signed, idempotent payment webhooks; never trust browser success redirects (G).
- Packages in private object storage with short-lived authorised links; download logging (H).
- No credential collection through ordinary forms/tickets (I).
- Audit log for admin and payment events, without secrets or unnecessary personal data.
- Content-Security-Policy once third-party scripts (payments, analytics) are known.
