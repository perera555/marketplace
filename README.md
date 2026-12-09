# Dhanushka Software Marketplace

The central marketplace for showcasing and selling Dhanushka Perera's web applications:
source-code licences, installation services, white-label packages and (later) hosted subscriptions.

Planned domain: `marketplace.dhanushkaperera.com`

> Each product application lives in its **own** repository and deployment. This project only
> manages listings, customers, orders, licences, downloads and support.

## Status

| Phase | Deliverable | Status |
| --- | --- | --- |
| A | Architecture, design system, project skeleton | ✅ Done |
| C (preview) | Static catalogue and product pages | ✅ Static preview |
| B | PostgreSQL/Prisma, authentication, roles | ⏳ Awaiting approval |
| D–M | Dashboard, admin, checkout, payments, licences, downloads, etc. | Not started |

No payments, accounts or database exist yet. All products are listed as **Coming Soon**.

## Quick start (Windows)

```powershell
npm install
copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |

## Editing products

Until the database arrives (Phase B/E), edit [`src/data/products.ts`](src/data/products.ts).
Do not mark a product `AVAILABLE` or add a price until it passes the checklist in
[`docs/COMMERCIAL_READINESS.md`](docs/COMMERCIAL_READINESS.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](docs/SECURITY.md)
- [Commercial readiness](docs/COMMERCIAL_READINESS.md)
