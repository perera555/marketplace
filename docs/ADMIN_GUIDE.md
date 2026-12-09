# Admin guide

## 1. Make yourself admin (one time)

Admin rights cannot be obtained by signing up on the website. You grant them from your own computer:

1. Open the live site → **Sign in** → **Create an account** with your business email.
2. In VS Code terminal, in this project folder:

   ```powershell
   npx vercel env pull .env.local     # only if .env.local is missing
   npm run admin:promote -- your-email@example.com
   ```

3. Sign out and sign in again. You now see **Admin** in the header, or go to `/admin`.

To remove admin rights: `npm run admin:promote -- email@example.com --demote`

## 2. Selling with bank transfer

| Step | Who | Where | Result |
| --- | --- | --- | --- |
| 1 | Customer | Product page → **Request invoice** | Order `Awaiting invoice` with reference like `DSM-2026-7KQ4XM` |
| 2 | You | Admin → Orders → enter amount + currency → **Issue invoice** | Customer sees amount, bank details and reference |
| 3 | Customer | Bank of Ceylon transfer with the reference | — |
| 4 | You | Check **your bank account** for the money + reference | — |
| 5 | You | Tick *I verified the funds* → **Mark paid & unlock download** | Licence key issued, **Download** button appears for the customer |

Never mark paid based on a customer's screenshot or message. Every action is recorded in the audit log.

Products can only be ordered when their status is `AVAILABLE` in `src/data/products.ts`.
Free products (`pricing: "FREE"` and `AVAILABLE`) are claimed instantly by signed-in customers.

## 3. Adding a download file (Cloudflare R2)

One-time setup:

1. Cloudflare dashboard → **R2** → Create bucket (e.g. `marketplace-packages`). Keep **Public access: disabled**.
2. R2 → **Manage API tokens** → Create token with **Object Read** for that bucket only.
3. In Vercel → Project → Settings → Environment Variables, add:
   `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`. Redeploy.

For each release:

1. Upload the ZIP to the bucket, e.g. `cineflix/cineflix-1.0.0.zip`.
2. Admin → **Download packages** → choose product, version `1.0.0`, key `cineflix/cineflix-1.0.0.zip`,
   file name `cineflix-1.0.0.zip` → **Register**.

Customers with an active, paid licence then get a **5-minute** private link each time they click Download.

**Never** put ZIPs in `public/`, GitHub, or any public link. The build fails if a ZIP is placed in `public/`.
