"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

/** Only allow same-site relative redirects (blocks //evil.com and absolute URLs). */
function safeNext(value: string | null, fallback: string) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\"))
    return fallback;
  return value;
}

export function AuthForm({
  mode,
  defaultNext = "/account",
  hideSwitch = false,
}: {
  mode: "login" | "register";
  defaultNext?: string;
  hideSwitch?: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"), defaultNext);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim();

    if (mode === "register") {
      if (password !== String(form.get("confirm") ?? "")) {
        setError("Passwords do not match.");
        return;
      }
    }

    setPending(true);
    const res =
      mode === "login"
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name });
    setPending(false);

    if (res.error) {
      setError(
        res.error.status === 429
          ? "Too many attempts. Please wait a minute and try again."
          : mode === "login"
            ? "Incorrect email or password."
            : (res.error.message ?? "Could not create the account."),
      );
      return;
    }
    router.replace(next);
    router.refresh();
  }

  const input =
    "mt-1.5 block w-full border border-navy-200 bg-white px-3.5 py-2.5 text-navy-900 outline-none focus:border-navy-900 focus:ring-1 focus:ring-navy-900";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {mode === "register" && (
        <label className="block text-sm font-medium text-navy-800">
          Full name
          <input name="name" required maxLength={100} autoComplete="name" className={input} />
        </label>
      )}
      <label className="block text-sm font-medium text-navy-800">
        Email address
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          className={input}
        />
      </label>
      <label className="block text-sm font-medium text-navy-800">
        Password
        <input
          name="password"
          type="password"
          required
          minLength={mode === "register" ? 10 : 1}
          maxLength={128}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          className={input}
        />
        {mode === "register" && (
          <span className="mt-1 block text-xs text-navy-600">At least 10 characters.</span>
        )}
      </label>
      {mode === "register" && (
        <label className="block text-sm font-medium text-navy-800">
          Confirm password
          <input
            name="confirm"
            type="password"
            required
            minLength={10}
            maxLength={128}
            autoComplete="new-password"
            className={input}
          />
        </label>
      )}

      {error && (
        <p role="alert" className="border-l-[3px] border-red-700 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-navy w-full py-3 disabled:opacity-60">
        {pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
      </button>

      <p className={`text-center text-sm text-navy-700 ${hideSwitch ? "hidden" : ""}`}>
        {mode === "login" ? (
          <>
            New customer?{" "}
            <Link href={`/register?next=${encodeURIComponent(next)}`} className="link-gold">
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href={`/login?next=${encodeURIComponent(next)}`} className="link-gold">
              Sign in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
