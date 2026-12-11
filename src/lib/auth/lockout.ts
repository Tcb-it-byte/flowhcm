const MAX_FAILED_LOGINS = 5;
const LOCKOUT_MINUTES = 15;

export function isCurrentlyLocked(
  lockedUntil: Date | null | undefined,
  now: Date = new Date(),
): boolean {
  return lockedUntil != null && lockedUntil.getTime() > now.getTime();
}

export function computeFailedLoginLockout(
  previousFailedLogins: number,
  now: Date = new Date(),
): { failedLogins: number; lockedUntil: Date | null } {
  const failedLogins = previousFailedLogins + 1;
  if (failedLogins >= MAX_FAILED_LOGINS) {
    return {
      failedLogins,
      lockedUntil: new Date(now.getTime() + LOCKOUT_MINUTES * 60 * 1000),
    };
  }
  return { failedLogins, lockedUntil: null };
}

export function resetLockoutState(): {
  failedLogins: number;
  lockedUntil: null;
} {
  return { failedLogins: 0, lockedUntil: null };
}

export const LOCKOUT = {
  MAX_FAILED_LOGINS,
  LOCKOUT_MINUTES,
} as const;
