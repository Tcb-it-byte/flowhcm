"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PayrollStatCard } from "@/components/payroll/PayrollStatCard";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  hrAccountRequestStats,
  hrAccountRequests as initialRequests,
  hrAccountRequestsFooterNote,
  type HrAccountRequest,
  type HrAccountRequestStatus,
} from "@/data/hrAccountRequests";

function PendingBadge({ status }: { status: HrAccountRequestStatus }) {
  if (status === "Pending") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#f3ecd0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a6b1a]">
        Pending
      </span>
    );
  }

  if (status === "Approved") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
        Approved
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#ececec] px-2.5 py-0.5 text-[11px] font-semibold text-[#616161]">
      Rejected
    </span>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </p>
      <p className="mt-1 text-[13px] font-medium text-[#1a1a1a]">{value}</p>
    </div>
  );
}

export function HrAccountRequestsView() {
  const [requests, setRequests] = useState<HrAccountRequest[]>(initialRequests);
  const [selectedId, setSelectedId] = useState(initialRequests[0]?.id ?? "");
  const [reason, setReason] = useState("");

  const selected = useMemo(
    () => requests.find((row) => row.id === selectedId) ?? requests[0] ?? null,
    [requests, selectedId],
  );

  const pendingCount = requests.filter((row) => row.status === "Pending").length;

  function approve(id: string) {
    setRequests((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status: "Approved" as const } : row,
      ),
    );
    setReason("");
  }

  function reject(id: string) {
    if (!reason.trim()) return;
    setRequests((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status: "Rejected" as const } : row,
      ),
    );
    setReason("");
  }

  return (
    <>
      <PageHeader
        title="HR Account Requests"
        subtitle={
          <span>
            <Link href="/super-admin" className="hover:text-[#1a1a1a]">
              Dashboard
            </Link>
            {" / Pending approvals / HR account requests"}
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <PayrollStatCard label="Pending" value={pendingCount} />
        <PayrollStatCard
          label="Approved This Month"
          value={hrAccountRequestStats.approvedThisMonth}
        />
        <PayrollStatCard
          label="Rejected This Month"
          value={hrAccountRequestStats.rejectedThisMonth}
        />
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-2.5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-5 py-3.5">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
              Requests
            </h2>
          </div>
          <div className="overflow-x-auto px-5 pb-4">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Name",
                    "Requested By",
                    "Department",
                    "Requested On",
                    "Status",
                    "Actions",
                  ].map((col) => (
                    <th
                      key={col}
                      className="py-3 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {requests.map((row) => (
                  <tr
                    key={row.id}
                    className={`border-b border-card-border/80 last:border-b-0 ${
                      selected?.id === row.id ? "bg-[#faf8f0]" : ""
                    }`}
                  >
                    <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.name}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.requestedBy}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.department}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.requestedOn}
                    </td>
                    <td className="py-3.5 pr-4">
                      <PendingBadge status={row.status} />
                    </td>
                    <td className="py-3.5 whitespace-nowrap text-[12.5px]">
                      <button
                        type="button"
                        onClick={() => setSelectedId(row.id)}
                        className="font-semibold text-accent hover:text-accent-hover"
                      >
                        Review
                      </button>
                      <span className="mx-1.5 text-muted-light">·</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(row.id);
                          approve(row.id);
                        }}
                        disabled={row.status !== "Pending"}
                        className="font-semibold text-accent hover:text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Approve
                      </button>
                      <span className="mx-1.5 text-muted-light">·</span>
                      <button
                        type="button"
                        onClick={() => setSelectedId(row.id)}
                        disabled={row.status !== "Pending"}
                        className="font-semibold text-accent hover:text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-card-border px-5 py-3 text-[12px] text-muted-light">
            {hrAccountRequestsFooterNote}
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Request Detail
          </h2>

          {selected ? (
            <>
              <div className="mt-4 space-y-4">
                <DetailField label="Name" value={selected.name} />
                <DetailField label="Email" value={selected.email} />
                <DetailField label="Department" value={selected.department} />
                <DetailField label="Designation" value={selected.designation} />
                <DetailField label="Role" value={selected.role} />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => reject(selected.id)}
                  disabled={selected.status !== "Pending" || !reason.trim()}
                  className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-4 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => approve(selected.id)}
                  disabled={selected.status !== "Pending"}
                  className="inline-flex h-9 items-center rounded-[4px] bg-accent px-4 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Approve
                </button>
              </div>

              <label className="mt-5 block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Reason (required to reject)
                </span>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  disabled={selected.status !== "Pending"}
                  className="h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent disabled:bg-[#f7f7f7]"
                />
              </label>
            </>
          ) : (
            <p className="mt-4 text-[13px] text-muted">No request selected.</p>
          )}
        </section>
      </div>
    </>
  );
}
