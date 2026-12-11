import { describe, expect, it } from "vitest";
import {
  computeFailedLoginLockout,
  isCurrentlyLocked,
  resetLockoutState,
} from "@/lib/auth/lockout";

describe("lockout", () => {
  const now = new Date("2026-12-10T12:00:00.000Z");

  it("allows four failed attempts without locking", () => {
    let failed = 0;
    let lockedUntil: Date | null = null;

    for (let i = 0; i < 4; i += 1) {
      const next = computeFailedLoginLockout(failed, now);
      failed = next.failedLogins;
      lockedUntil = next.lockedUntil;
    }

    expect(failed).toBe(4);
    expect(lockedUntil).toBeNull();
    expect(isCurrentlyLocked(lockedUntil, now)).toBe(false);
  });

  it("locks on the fifth failed attempt", () => {
    const fifth = computeFailedLoginLockout(4, now);
    expect(fifth.failedLogins).toBe(5);
    expect(fifth.lockedUntil).toEqual(
      new Date("2026-12-10T12:15:00.000Z"),
    );
    expect(isCurrentlyLocked(fifth.lockedUntil, now)).toBe(true);
  });

  it("allows login again after the lock expires", () => {
    const lockedUntil = new Date("2026-12-10T12:15:00.000Z");
    const afterExpiry = new Date("2026-12-10T12:15:01.000Z");
    expect(isCurrentlyLocked(lockedUntil, afterExpiry)).toBe(false);
  });

  it("resets failed logins and lockout on success", () => {
    expect(resetLockoutState()).toEqual({
      failedLogins: 0,
      lockedUntil: null,
    });
  });
});
