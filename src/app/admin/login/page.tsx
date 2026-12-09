import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false },
};

// Public page (no requireAdmin here). Access to /admin itself is still checked
// on the server for every page and action: only accounts with role ADMIN get in.
export default function AdminLoginPage() {
  return (
    <div className="bg-navy-950 py-16">
      <div className="container-page max-w-md">
        <div className="border border-navy-800 border-t-[3px] border-t-gold-500 bg-white p-8">
          <p className="eyebrow">Administration</p>
          <h1 className="mt-2 text-2xl text-navy-900">Admin login</h1>
          <p className="mt-2 text-sm text-navy-700">
            Sign in with your administrator account to manage orders, payments, customers
            and downloads.
          </p>
          <div className="mt-8">
            <Suspense>
              <AuthForm mode="login" defaultNext="/admin" hideSwitch />
            </Suspense>
          </div>
        </div>
        <p className="mt-6 text-center text-xs leading-5 text-navy-200">
          Not an administrator?{" "}
          <Link href="/login" className="text-gold-400 underline underline-offset-4">
            Customer sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
