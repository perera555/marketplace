import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

/** Header account link. Reads the session → rendered inside <Suspense>. */
export async function AccountLink() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href="/login" className="btn-navy">
        Sign in
      </Link>
    );
  }
  return (
    <span className="flex items-center gap-2">
      {user.role === "ADMIN" && (
        <Link href="/admin" className="btn-gold px-4">
          Admin
        </Link>
      )}
      <Link href="/account" className="btn-navy px-4">
        My account
      </Link>
    </span>
  );
}

export function AccountLinkFallback() {
  return (
    <Link href="/account" className="btn-navy">
      My account
    </Link>
  );
}
