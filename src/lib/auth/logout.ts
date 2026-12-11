"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { getRequestMeta } from "@/lib/auth/request";
import {
  destroySession,
  getSession,
  revokeAllSessions,
} from "@/lib/auth/session";
import { prisma } from "@/lib/db";

async function auditLogout(action: "LOGOUT" | "LOGOUT_ALL_DEVICES") {
  const session = await getSession();
  if (!session) return null;

  const membership = await prisma.userRole.findFirst({
    where: { userId: session.user.id },
    include: { role: true },
  });

  const { ip } = await getRequestMeta();
  await writeAudit({
    tenantId: session.user.tenantId,
    userId: session.user.id,
    role: membership?.role.name ?? null,
    action,
    module: "auth",
    result: "SUCCESS",
    ip,
  });

  return session;
}

export async function logoutAction(): Promise<void> {
  await auditLogout("LOGOUT");
  await destroySession();
  redirect("/super-admin/login");
}

export async function logoutAllDevicesAction(): Promise<void> {
  const session = await auditLogout("LOGOUT_ALL_DEVICES");
  if (session) {
    await revokeAllSessions(session.user.id);
  } else {
    await destroySession();
  }
  redirect("/super-admin/login");
}
