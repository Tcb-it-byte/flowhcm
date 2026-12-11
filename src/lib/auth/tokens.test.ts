import { describe, expect, it } from "vitest";
import { hashSessionToken } from "@/lib/auth/tokens";

describe("hashSessionToken", () => {
  it("is deterministic and never equals the raw token", () => {
    const token = "plain-session-token-value";
    const first = hashSessionToken(token);
    const second = hashSessionToken(token);

    expect(first).toBe(second);
    expect(first).not.toBe(token);
    expect(first).toHaveLength(64);
  });
});
