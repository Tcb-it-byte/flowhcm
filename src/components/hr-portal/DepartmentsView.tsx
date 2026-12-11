"use client";

import Link from "next/link";
import { useState } from "react";
import { StatusBadge } from "@/components/hr-portal/StatusBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrDepartments } from "@/data/hr-portal";

export function DepartmentsView() {
  const [selectedId, setSelectedId] = useState(hrDepartments[1]?.id ?? hrDepartments[0]!.id);
  const selected =
    hrDepartments.find((dept) => dept.id === selectedId) ?? hrDepartments[0]!;
  const remaining = Math.max(selected.employees - selected.preview.length, 0);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Departments
        </h1>
        <Link
          href="/hr/employees/dialogs"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Request new department
        </Link>
      </header>

      <div className="grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1fr)_280px]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              All departments
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Department", "Head", "Employees", "Status", "Actions"].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {hrDepartments.map((dept) => {
                  const active = dept.id === selected.id;
                  return (
                    <tr
                      key={dept.id}
                      className={`border-b border-card-border/80 last:border-b-0 ${
                        active ? "bg-[#fafaf7]" : ""
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedId(dept.id)}
                          className="text-left text-[13px] font-semibold text-[#1a1a1a] hover:text-accent-hover"
                        >
                          {dept.name}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                        {dept.head ?? "—"}
                      </td>
                      <td className="px-4 py-3.5 text-[13px] tabular-nums text-[#1a1a1a]">
                        {dept.employees}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={dept.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-col items-start gap-1">
                          <Link
                            href={`/hr/employees?department=${encodeURIComponent(dept.name)}`}
                            className="inline-flex h-8 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                          >
                            View employees
                          </Link>
                          <button
                            type="button"
                            className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                          >
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            {selected.name} · {selected.employees} employees
          </h2>
          <ul className="mt-3 space-y-2">
            {selected.preview.map((person) => (
              <li key={person.name} className="text-[12.5px] text-[#1a1a1a]">
                <span className="font-medium">{person.name}</span>
                <span className="text-muted"> ({person.role})</span>
              </li>
            ))}
          </ul>
          {remaining > 0 ? (
            <Link
              href={`/hr/employees?department=${encodeURIComponent(selected.name)}`}
              className="mt-3 inline-block text-[12.5px] font-semibold text-accent hover:text-accent-hover"
            >
              +{remaining} more
            </Link>
          ) : null}
          <p className="mt-4 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
            Creating or deactivating departments needs Super Admin permission.
          </p>
        </aside>
      </div>
    </>
  );
}
