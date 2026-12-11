import type { Prisma, PrismaClient } from "@prisma/client";
import { io } from "next/cache";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { writeAudit } from "@/lib/audit";
import { getRequestMeta } from "@/lib/auth/request";
import { revokeAllSessions } from "@/lib/auth/session";
import {
  AUTH_TOKEN_TTL_MS,
  createAuthToken,
  hashAuthToken,
} from "@/lib/auth/tokens";
import { prisma } from "@/lib/db";

const passwordRule = z
  .string()
  .min(10, "Use at least 10 characters.")
  .regex(/[A-Za-z]/, "Include at least one letter.")
  .regex(/[0-9]/, "Include at least one number.");

export const newPasswordSchema = z
  .object({
    password: passwordRule,
    confirm: z.string(),
  })
  .refine((value) => value.password === value.confirm, {
    path: ["confirm"],
    message: "Passwords do not match.",
  });

export class AccountAccessError extends Error {
  constructor(message = "This link is invalid or has expired.") {
    super(message);
    this.name = "AccountAccessError";
  }
}

type TokenClient = Prisma.TransactionClient | PrismaClient;

export async function createAuthTokenRecord(
  client: TokenClient,
  input: {
    tenantId: string;
    userId: string;
    purpose: "INVITE" | "RESET";
  },
) {
  const token = createAuthToken();
  const tokenHash = hashAuthToken(token);
  const expiresAt = new Date(Date.now() + AUTH_TOKEN_TTL_MS);
  await client.authToken.create({
    data: {
      tenantId: input.tenantId,
      userId: input.userId,
      tokenHash,
      purpose: input.purpose,
      expiresAt,
    },
  });
  return { token, expiresAt };
}

export function inviteUrlFor(origin: string, token: string) {
  return `${origin.replace(/\/$/, "")}/invite/${token}`;
}

export async function authTokenStatus(rawToken: string): Promise<"valid" | "invalid"> {
  if (!rawToken) return "invalid";
  const row = await prisma.authToken.findUnique({
    where: { tokenHash: hashAuthToken(rawToken) },
    select: { usedAt: true, expiresAt: true },
  });
  await io();
  if (!row || row.usedAt || row.expiresAt.getTime() <= Date.now()) return "invalid";
  return "valid";
}

export async function setPasswordWithToken(rawToken: string, password: string) {
  const parsed = passwordRule.safeParse(password);
  if (!parsed.success) {
    throw new AccountAccessError(
      parsed.error.issues[0]?.message ??
        "Password must be at least 10 characters and include a letter and a number.",
    );
  }

  const tokenHash = hashAuthToken(rawToken);
  const existing = await prisma.authToken.findUnique({ where: { tokenHash } });
  await io();
  if (!existing || existing.usedAt || existing.expiresAt.getTime() <= Date.now()) {
    throw new AccountAccessError();
  }

  const passwordHash = await bcrypt.hash(parsed.data, 12);
  const record = await prisma.$transaction(
    async (tx) => {
      const current = await tx.authToken.findUnique({ where: { id: existing.id } });
      if (!current || current.usedAt || current.expiresAt.getTime() <= Date.now()) {
        throw new AccountAccessError();
      }

      await tx.user.update({
        where: { id: current.userId },
        data: {
          passwordHash,
          failedLogins: 0,
          lockedUntil: null,
        },
      });
      await tx.authToken.update({
        where: { id: current.id },
        data: { usedAt: new Date() },
      });
      await tx.session.updateMany({
        where: { userId: current.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      return current;
    },
    { maxWait: 10_000, timeout: 20_000 },
  );

  await revokeAllSessions(record.userId);

  const membership = await prisma.userRole.findFirst({
    where: { userId: record.userId },
    include: { role: true },
  });
  const { ip } = await getRequestMeta();
  await writeAudit({
    tenantId: record.tenantId,
    userId: record.userId,
    role: membership?.role.name ?? null,
    action: "PASSWORD_SET",
    module: "auth",
    recordId: record.userId,
    result: "SUCCESS",
    ip,
  });
}
