"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { HrPermissionToggle } from "@/lib/hr-types";

export function HrPermissionsPanel({
  permissions,
  pending = false,
  error,
  onSave,
}: {
  permissions: HrPermissionToggle[];
  pending?: boolean;
  error?: string | null;
  onSave: (groups: Record<string, boolean>) => void;
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(permissions.map((permission) => [permission.id, permission.enabled])),
  );

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="rounded-[4px] border border-card-border bg-card p-5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
        HR Permissions
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {permissions.map((permission) => {
          const isOn = checked[permission.id];
          return (
            <button
              key={permission.id}
              type="button"
              disabled={pending}
              onClick={() => toggle(permission.id)}
              className="flex items-center gap-3 rounded-[4px] border border-card-border bg-white px-3.5 py-3 text-left transition-colors hover:border-accent/50 disabled:opacity-60"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
                  isOn ? "border-accent bg-accent text-white" : "border-[#cfcfc7] bg-white"
                }`}
              >
                {isOn ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
              </span>
              <span className="text-[13px] font-medium text-[#1a1a1a]">
                {permission.label}
              </span>
            </button>
          );
        })}
      </div>

      {error ? <p className="mt-3 text-[12.5px] text-[#b42318]">{error}</p> : null}

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          disabled={pending}
          onClick={() => onSave(checked)}
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save permissions"}
        </button>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-muted-light">
        A group is on only when every permission in it is granted. Saving records only the
        differences from the HR role. Super Admin access can never be removed from the last
        active Super Admin.
      </p>
    </section>
  );
}
