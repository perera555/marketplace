import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-start py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-navy-700">The page you are looking for does not exist.</p>
      <Link href="/products" className="btn-navy mt-8">
        Browse software
      </Link>
    </div>
  );
}
