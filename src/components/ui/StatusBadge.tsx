import { statusLabels, type ProductStatus } from "@/data/products";

const styles: Record<ProductStatus, string> = {
  DRAFT: "bg-navy-100 text-navy-700",
  COMING_SOON: "bg-gold-100 text-gold-700",
  BETA: "bg-navy-100 text-navy-800",
  AVAILABLE: "bg-emerald-100 text-emerald-800",
  DISCONTINUED: "bg-zinc-200 text-zinc-700",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
