import type { ReactNode } from "react";

export function AuthShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-navy-50 py-16">
      <div className="container-page max-w-md">
        <div className="border border-navy-100 border-t-[3px] border-t-gold-500 bg-white p-8">
          <h1 className="text-2xl text-navy-900">{title}</h1>
          <p className="mt-2 text-sm text-navy-700">{intro}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mt-6 text-center text-xs leading-5 text-navy-600">
          We never ask for your password by email, phone or support ticket.
        </p>
      </div>
    </div>
  );
}
