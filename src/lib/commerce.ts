import "server-only";
import { randomBytes } from "node:crypto";

// Crockford-style alphabet: no 0/O/1/I/L to avoid transcription mistakes on bank slips.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function randomCode(length: number) {
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

/** Bank-transfer payment reference, e.g. DSM-2026-7KQ4XM */
export function newOrderReference() {
  return `DSM-${new Date().getUTCFullYear()}-${randomCode(6)}`;
}

/** Licence key, e.g. DSML-7KQ4-XMA9-3PZT-RW8N */
export function newLicenceKey() {
  return `DSML-${[0, 1, 2, 3].map(() => randomCode(4)).join("-")}`;
}

export const licenceTypeLabels = {
  PERSONAL: "Personal",
  SINGLE_BUSINESS: "Single Business",
  EXTENDED_COMMERCIAL: "Extended Commercial",
  WHITE_LABEL: "White-Label",
  ENTERPRISE: "Enterprise",
  FREE: "Free",
} as const;

export const paidLicenceTypes = [
  "PERSONAL",
  "SINGLE_BUSINESS",
  "EXTENDED_COMMERCIAL",
  "WHITE_LABEL",
  "ENTERPRISE",
] as const;

export const orderStatusLabels = {
  PENDING_INVOICE: "Awaiting invoice",
  AWAITING_TRANSFER: "Awaiting bank transfer",
  PAID: "Paid",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
} as const;

export const SUPPORTED_CURRENCIES = ["LKR", "USD"] as const;

export function formatMoney(amount: { toString(): string } | null, currency: string | null) {
  if (amount == null || !currency) return "To be confirmed";
  // Decimal → string keeps exact cents; format for display only.
  const [whole, cents = "00"] = amount.toString().split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${currency} ${grouped}.${cents.padEnd(2, "0").slice(0, 2)}`;
}
