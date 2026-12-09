"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { hrPermissions } from "@/data/hr";

export function HrPermissionsPanel() {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(hrPermissions.map((p) => [p.id, p.defaultChecked])),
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
        {hrPermissions.map((permission) => {
          const isOn = checked[permission.id];
          return (
            <button
              key={permission.id}
              type="button"
              onClick={() => toggle(permission.id)}
              className="flex items-center gap-3 rounded-[4px] border border-card-border bg-white px-3.5 py-3 text-left transition-colors hover:border-accent/50"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
                  isOn
                    ? "border-accent bg-accent text-white"
                    : "border-[#cfcfc7] bg-white"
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

      <p className="mt-4 text-[12px] leading-relaxed text-muted-light">
        Sample selection. Changes are logged with before and after values. Super Admin
        access can never be removed from the last active Super Admin.
      </p>
    </section>
  );
}
