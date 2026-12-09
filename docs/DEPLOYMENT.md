# Deployment

## Current setup

- Source: GitHub `perera555/marketplace` (branch `main`).
- Hosting: Vercel project linked to that repository. Every push to `main` deploys to production;
  other branches get preview deployments.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Defaults to `https://marketplace.dhanushkaperera.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Business inbox shown on `/contact` |

Never commit `.env*` files (only `.env.example`).

## Database (Neon via Vercel integration)

- Resource `marketplace-db` (Neon free plan, region iad1), connected to this project for all environments.
- **Local and production currently use the same database.** Before working on schema changes, create a
  Neon development branch and point `.env.local` at it.
- Migrations are NOT run automatically on deploy. After a schema change:
  1. Back up / branch the database in the Neon dashboard.
  2. `npx prisma migrate dev --name <change>` against the dev branch.
  3. Review the SQL in `prisma/migrations/`, commit.
  4. With approval: `npm run db:migrate` against production (`DATABASE_URL_UNPOOLED`).

See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for admin setup, the bank-transfer workflow and R2 downloads.

## Connecting the custom domain (Phase M — owner action)

1. Vercel → Project → Settings → Domains → add `marketplace.dhanushkaperera.com`.
2. Vercel shows the exact DNS record (usually a `CNAME` to a Vercel target).
3. In Cloudflare DNS for `dhanushkaperera.com`, add **only that record**. Do not change unrelated records.
   If Cloudflare proxy (orange cloud) causes certificate issues, set the record to "DNS only".
4. Wait for Vercel to show the domain as valid and HTTPS issued.

## Local production check (Windows)

```powershell
npm install
npm run typecheck
npm run build
npm run start
```

## Troubleshooting

- **Build fails on Vercel but not locally**: check Node version in Vercel settings matches local (Node 20+).
- **Wrong canonical / sitemap URLs**: set `NEXT_PUBLIC_SITE_URL` and redeploy.
