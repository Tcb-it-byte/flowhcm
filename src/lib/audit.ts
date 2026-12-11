import type { AuditResult, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

const SENSITIVE_KEY = /password|token|hash|secret|card|cvv/i;

export function sanitizeForAudit(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeForAudit(item));
  }

  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY.test(key)) continue;
      out[key] = sanitizeForAudit(nested);
    }
    return out;
  }

  return value;
}

type WriteAuditInput = {
  tenantId: string;
  userId?: string | null;
  role?: string | null;
  action: string;
  module: string;
  recordId?: string | null;
  before?: unknown;
  after?: unknown;
  reason?: string | null;
  result: AuditResult;
  ip?: string | null;
};

export async function writeAudit(input: WriteAuditInput) {
  const before =
    input.before === undefined
      ? undefined
      : (sanitizeForAudit(input.before) as Prisma.InputJsonValue);
  const after =
    input.after === undefined
      ? undefined
      : (sanitizeForAudit(input.after) as Prisma.InputJsonValue);

  return prisma.auditLog.create({
    data: {
      tenantId: input.tenantId,
      userId: input.userId ?? null,
      role: input.role ?? null,
      action: input.action,
      module: input.module,
      recordId: input.recordId ?? null,
      before,
      after,
      reason: input.reason ?? null,
      result: input.result,
      ip: input.ip ?? null,
    },
  });
}
