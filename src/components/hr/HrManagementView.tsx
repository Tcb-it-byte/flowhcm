"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { ConfirmDialog } from "@/components/hr/ConfirmDialog";
import { HrFilters } from "@/components/hr/HrFilters";
import { HrStatCard } from "@/components/hr/HrStatCard";
import { HrTable } from "@/components/hr/HrTable";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { HrListItem, HrListResult, OrgDepartment } from "@/lib/hr-types";
import { setHrActiveAction } from "@/server/actions/hr";

export function HrManagementView({
  list,
  departments,
  query,
}: {
  list: HrListResult;
  departments: OrgDepartment[];
  query: { q: string; department: string; status: string; page: number };
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [search, setSearch] = useState(query.q);
  const [syncedQuery, setSyncedQuery] = useState(query.q);
  const [error, setError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [target, setTarget] = useState<HrListItem | null>(null);

  if (query.q !== syncedQuery) {
    setSyncedQuery(query.q);
    setSearch(query.q);
  }

  useEffect(() => {
    if (search === query.q) return;
    const handle = window.setTimeout(() => {
      const params = new URLSearchParams();
      if (search.trim()) params.set("q", search.trim());
      if (query.department !== "All") params.set("department", query.department);
      if (query.status !== "All") params.set("status", query.status);
      const qs = params.toString();
      router.replace(qs ? `/super-admin/hr?${qs}` : "/super-admin/hr");
    }, 300);
    return () => window.clearTimeout(handle);
  }, [search, query.q, query.department, query.status, router]);

  function replaceQuery(next: {
    q?: string;
    department?: string;
    status?: string;
    page?: number;
  }) {
    const params = new URLSearchParams();
    const q = next.q ?? query.q;
    const department = next.department ?? query.department;
    const status = next.status ?? query.status;
    const page = next.page ?? query.page;
    if (q.trim()) params.set("q", q.trim());
    if (department && department !== "All") params.set("department", department);
    if (status && status !== "All") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    router.replace(qs ? `/super-admin/hr?${qs}` : "/super-admin/hr");
  }

  function toggleStatus(record: HrListItem) {
    if (record.status === "Active") {
      setTarget(record);
      setError(null);
      return;
    }
    runStatus(record, true);
  }

  function runStatus(record: HrListItem, active: boolean) {
    setPendingId(record.id);
    setError(null);
    startTransition(async () => {
      const result = await setHrActiveAction({
        employeeId: record.id,
        active,
        confirm: !active,
      });
      setPendingId(null);
      setTarget(null);
      if (!result.ok) {
        setError(result.error ?? "Could not update this account.");
        return;
      }
      router.refresh();
    });
  }

  const exportParams = new URLSearchParams();
  if (query.q.trim()) exportParams.set("q", query.q.trim());
  if (query.department !== "All") exportParams.set("department", query.department);
  if (query.status !== "All") exportParams.set("status", query.status);
  const exportQuery = exportParams.toString();
  const exportHref = exportQuery
    ? `/super-admin/hr/export?${exportQuery}`
    : "/super-admin/hr/export";

  return (
    <>
      <PageHeader
        title="HR Management"
        subtitle="Control who can access the HR portal"
        actions={
          <>
            <a
              href={exportHref}
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Export
            </a>
            <Link
              href="/super-admin/hr/add"
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              Add HR
            </Link>
          </>
        }
      />

      {error ? (
        <div className="mb-3 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] text-[#b42318]">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <HrStatCard label="Total HR" value={String(list.total).padStart(2, "0")} />
        <HrStatCard label="Active" value={String(list.active).padStart(2, "0")} />
        <HrStatCard label="Inactive" value={String(list.inactive).padStart(2, "0")} />
      </div>

      <div className="mt-2.5">
        <HrFilters
          search={search}
          department={query.department}
          status={query.status}
          departments={departments}
          onSearchChange={setSearch}
          onDepartmentChange={(department) => replaceQuery({ department, page: 1 })}
          onStatusChange={(status) => replaceQuery({ status, page: 1 })}
        />
      </div>

      <div className="mt-2.5">
        <HrTable records={list.items} pendingId={pending ? pendingId : null} onToggleStatus={toggleStatus} />
      </div>

      {list.pageCount > 1 ? (
        <div className="mt-3 flex items-center justify-between text-[12.5px] text-muted">
          <span>
            Page {list.page} of {list.pageCount}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={list.page <= 1}
              onClick={() => replaceQuery({ page: list.page - 1 })}
              className="font-semibold text-accent disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={list.page >= list.pageCount}
              onClick={() => replaceQuery({ page: list.page + 1 })}
              className="font-semibold text-accent disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={target != null}
        title="Deactivate HR account"
        body={
          target
            ? `Deactivate ${target.firstName} ${target.lastName}? They will be signed out and cannot use this account until it is activated again.`
            : ""
        }
        confirmLabel="Deactivate"
        pending={pending}
        onClose={() => setTarget(null)}
        onConfirm={() => {
          if (target) runStatus(target, false);
        }}
      />
    </>
  );
}
