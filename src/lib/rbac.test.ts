import { describe, expect, it, vi } from "vitest";
import {
  assertNotLastSuperAdmin,
  LastSuperAdminError,
} from "@/lib/rbac";

describe("assertNotLastSuperAdmin", () => {
  it("blocks when the user is the only active Super Admin", async () => {
    const client = {
      userRole: {
        findFirst: vi.fn().mockResolvedValue({
          role: { tenantId: "tenant-1" },
        }),
        count: vi.fn().mockResolvedValue(1),
      },
    };

    await expect(
      assertNotLastSuperAdmin("user-1", client),
    ).rejects.toBeInstanceOf(LastSuperAdminError);
  });

  it("allows when another active Super Admin exists", async () => {
    const client = {
      userRole: {
        findFirst: vi.fn().mockResolvedValue({
          role: { tenantId: "tenant-1" },
        }),
        count: vi.fn().mockResolvedValue(2),
      },
    };

    await expect(
      assertNotLastSuperAdmin("user-1", client),
    ).resolves.toBeUndefined();
  });
});
