import { cache } from "react";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@prisma/client";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/auth/constants";
import { createSessionToken, hashSessionToken } from "@/lib/auth/tokens";
import { prisma } from "@/lib/db";

export { SESSION_COOKIE } from "@/lib/auth/constants";

export type SessionUser = User;

export type AuthSession = {
  sessionId: string;
  user: SessionUser;
};

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export async function createSession(
  userId: string,
  meta: { ip?: string | null; userAgent?: string | null },
) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  const token = createSessionToken();
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

  await prisma.session.create({
    data: {
      tenantId: user.tenantId,
      userId: user.id,
      tokenHash,
      userAgent: meta.userAgent ?? null,
      ip: meta.ip ?? null,
      expiresAt,
    },
  });

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, cookieOptions());

  return { token, expiresAt };
}

export const getSession = cache(async (): Promise<AuthSession | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const tokenHash = hashSessionToken(token);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session) return null;
  if (session.revokedAt) return null;
  // cookies() can resolve during partial prefetch; exclude the clock read.
  await io();
  if (session.expiresAt.getTime() <= Date.now()) return null;
  if (session.user.status !== "ACTIVE") return null;

  return {
    sessionId: session.id,
    user: session.user,
  };
});

export async function requireUser(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    redirect("/super-admin/login");
  }

  const superAdmin = await prisma.userRole.findFirst({
    where: {
      userId: session.user.id,
      role: { name: "Super Admin" },
    },
    select: { id: true },
  });

  if (!superAdmin) {
    try {
      await destroySession();
    } catch (error) {
      if (isRedirectError(error)) throw error;
      redirect("/super-admin/session/end");
    }
    redirect("/super-admin/login");
  }

  return session.user;
}

function isRedirectError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.startsWith("NEXT_REDIRECT")
  );
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;

  if (token) {
    const tokenHash = hashSessionToken(token);
    await io();
    await prisma.session.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  jar.delete(SESSION_COOKIE);
}

export async function revokeAllSessions(userId: string) {
  await prisma.session.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });

  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return;

  const current = await prisma.session.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: { userId: true },
  });

  if (!current || current.userId === userId) {
    jar.delete(SESSION_COOKIE);
  }
}
