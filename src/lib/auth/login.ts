"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { writeAudit } from "@/lib/audit";
import {
  computeFailedLoginLockout,
  isCurrentlyLocked,
  resetLockoutState,
} from "@/lib/auth/lockout";
import { getRequestMeta } from "@/lib/auth/request";
import { createSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

const GENERIC_ERROR = "Incorrect email or password.";
const LOCKED_ERROR = "Too many attempts. Try again in 15 minutes.";

/** Precomputed bcrypt hash for unknown-email timing parity. */
const DUMMY_PASSWORD_HASH =
  "$2b$12$Isn1hCHs7eZQfkXuMZASaOy5HGKfd7HvHQcj390/ocMf94n5IRulO";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .transform((value) => value.toLowerCase()),
  password: z.string().min(1),
});

export type LoginState = {
  error?: string;
};

async function findLoginTenantId() {
  const tenant = await prisma.tenant.findFirst({
    where: { name: "Crescent Builders" },
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });
  return tenant?.id ?? null;
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: GENERIC_ERROR };
  }

  const { email, password } = parsed.data;
  const { ip, userAgent } = await getRequestMeta();
  const tenantId = await findLoginTenantId();

  const user = tenantId
    ? await prisma.user.findUnique({
        where: {
          tenantId_email: {
            tenantId,
            email,
          },
        },
        include: {
          userRoles: {
            include: { role: true },
          },
        },
      })
    : null;

  const roleName = user?.userRoles[0]?.role.name ?? null;

  if (user && isCurrentlyLocked(user.lockedUntil)) {
    await writeAudit({
      tenantId: user.tenantId,
      userId: user.id,
      role: roleName,
      action: "ACCOUNT_LOCKED",
      module: "auth",
      result: "FAILURE",
      reason: "Login attempted while locked",
      ip,
    });
    return { error: LOCKED_ERROR };
  }

  const passwordHash = user?.passwordHash ?? DUMMY_PASSWORD_HASH;
  const passwordMatches = await bcrypt.compare(password, passwordHash);

  if (!user || user.status !== "ACTIVE" || !passwordMatches) {
    if (user && user.status === "ACTIVE") {
      const lockout = computeFailedLoginLockout(user.failedLogins);
      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLogins: lockout.failedLogins,
          lockedUntil: lockout.lockedUntil,
        },
      });

      await writeAudit({
        tenantId: user.tenantId,
        userId: user.id,
        role: roleName,
        action:
          lockout.lockedUntil != null ? "ACCOUNT_LOCKED" : "LOGIN_FAILED",
        module: "auth",
        result: "FAILURE",
        reason: "Incorrect password",
        ip,
      });
    } else if (tenantId) {
      await writeAudit({
        tenantId,
        userId: user?.id ?? null,
        role: roleName,
        action: "LOGIN_FAILED",
        module: "auth",
        result: "FAILURE",
        reason: user ? "Inactive user" : "Unknown email",
        ip,
      });
    }

    return { error: GENERIC_ERROR };
  }

  const isSuperAdmin = user.userRoles.some(
    (membership) => membership.role.name === "Super Admin",
  );
  if (!isSuperAdmin) {
    await writeAudit({
      tenantId: user.tenantId,
      userId: user.id,
      role: roleName,
      action: "LOGIN_FAILED",
      module: "auth",
      result: "FAILURE",
      reason: "Missing Super Admin role",
      ip,
    });
    return { error: GENERIC_ERROR };
  }

  const reset = resetLockoutState();
  await prisma.user.update({
    where: { id: user.id },
    data: {
      failedLogins: reset.failedLogins,
      lockedUntil: reset.lockedUntil,
      lastLoginAt: new Date(),
    },
  });

  await createSession(user.id, { ip, userAgent });

  await writeAudit({
    tenantId: user.tenantId,
    userId: user.id,
    role: roleName,
    action: "LOGIN_SUCCESS",
    module: "auth",
    result: "SUCCESS",
    ip,
  });

  redirect("/super-admin/dashboard");
}
