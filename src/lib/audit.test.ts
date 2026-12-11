import { describe, expect, it } from "vitest";
import { sanitizeForAudit } from "@/lib/audit";

describe("sanitizeForAudit", () => {
  it("strips nested password and token keys", () => {
    const input = {
      email: "a@b.com",
      password: "secret",
      nested: {
        token: "abc",
        keep: true,
        deeper: {
          passwordHash: "x",
          cardNumber: "4111",
          ok: 1,
        },
      },
      list: [{ secret: "no", value: "yes" }],
    };

    expect(sanitizeForAudit(input)).toEqual({
      email: "a@b.com",
      nested: {
        keep: true,
        deeper: {
          ok: 1,
        },
      },
      list: [{ value: "yes" }],
    });
  });
});
