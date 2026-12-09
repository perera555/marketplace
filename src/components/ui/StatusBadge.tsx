import { statusLabels, type ProductStatus } from "@/data/products";

const styles: Record<ProductStatus, string> = {
  DRAFT: "border-navy-200 text-navy-600",
  COMING_SOON: "border-gold-600 bg-gold-50 text-gold-700",
  BETA: "border-navy-600 text-navy-700",
  AVAILABLE: "border-emerald-700 bg-emerald-50 text-emerald-800",
  DISCONTINUED: "border-zinc-400 text-zinc-600",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return <span className={`badge ${styles[status]}`}>{statusLabels[status]}</span>;
}
