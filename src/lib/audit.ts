import "server-only";
import { prisma } from "@/lib/db";
import type { Prisma } from "@/generated/prisma/client";

/** Record an important admin/payment event. Never pass passwords, tokens or secrets. */
export async function audit(
  actorId: string | null,
  action: string,
  entity: string,
  entityId: string | null,
  details?: Prisma.InputJsonValue,
) {
  await prisma.auditLog.create({ data: { actorId, action, entity, entityId, details } });
}
