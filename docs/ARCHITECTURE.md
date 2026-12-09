# Architecture

## Principles

- One standalone marketplace. Product apps stay in their own repos, deployments and databases.
- Single-owner store first; data model designed so multi-vendor can be added later (not built now).
- Staged launch: catalogue → accounts → test-mode checkout → live payments only after approval.

## Stack

| Area | Choice | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, Cache Components) | 16.5.1 |
| UI | React | 19.3.1 |
| Language | TypeScript (strict) | 5.x |
| Styling | Tailwind CSS v4 | 4.3.3 |
| Hosting | Vercel | — |
| DNS | Cloudflare | — |
| Database (Phase B) | PostgreSQL (Neon) + Prisma | to be selected |

## Folder structure

```
src/
  app/                    routes (App Router)
    page.tsx              home
    products/             catalogue + [slug] detail (statically generated)
    services/ pricing/ about/ faq/ contact/
    legal/[doc]/          terms, privacy, licensing (placeholders until Phase K)
    robots.ts sitemap.ts not-found.tsx
  components/
    layout/               header, footer
    ui/                   design-system primitives
    products/             product components
  data/products.ts        temporary static catalogue (replaced by DB in Phase B/E)
  lib/site.ts             site config + navigation
docs/                     project documentation
```

Planned additions per phase: `(auth)/`, `dashboard/`, `admin/`, `checkout/`, `api/`,
`src/lib/{auth,db,payments,licensing,storage,email,security,validation}`, `src/services/*`, `prisma/`.

## Design system

Defined in `src/app/globals.css` (`@theme`): navy (`navy-50…950`), gold (`gold-50…700`), white.
Accessibility rules: gold-700 for gold text on light backgrounds; gold-400 for gold text on navy;
gold-500 only for fills/borders. Visible focus ring on all interactive elements; skip link; no
JS-dependent navigation (mobile menu uses `<details>`).

## Product status model

`DRAFT` (hidden) · `COMING_SOON` · `BETA` · `AVAILABLE` (only purchasable state) · `DISCONTINUED`.
See `isPurchasable()` in `src/data/products.ts`.
