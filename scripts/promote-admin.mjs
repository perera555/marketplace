// Grant ADMIN role to an existing account. Run on YOUR computer only:
//   npm run admin:promote -- you@example.com
// Admin rights can never be obtained by signing up on the website.
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
config({ quiet: true });

const email = (process.argv[2] ?? "").trim().toLowerCase();
const demote = process.argv.includes("--demote");
if (!email || !email.includes("@")) {
  console.error("Usage: npm run admin:promote -- <email> [--demote]");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL not found. Run: npx vercel env pull .env.local");
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const role = demote ? "CUSTOMER" : "ADMIN";
const rows = await sql`UPDATE "user" SET role = ${role}, "updatedAt" = now() WHERE lower(email) = ${email} RETURNING id`;
if (rows.length === 0) {
  console.error(`No account found for that email. Register on the website first.`);
  process.exit(1);
}
await sql`INSERT INTO audit_log (id, "actorId", action, entity, "entityId", "createdAt")
          VALUES (${"cli_" + Date.now()}, NULL, ${demote ? "user.demoted" : "user.promoted"}, 'user', ${rows[0].id}, now())`;
console.log(`✓ ${email} is now ${role}. Sign out and sign in again to refresh.`);
