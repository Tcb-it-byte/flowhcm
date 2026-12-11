"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { ConfirmDialog } from "@/components/hr/ConfirmDialog";
import { InviteLinkDialog } from "@/components/hr/InviteLinkDialog";
import { PayrollStatCard } from "@/components/payroll/PayrollStatCard";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { HrRequestListResult, HrRequestRow, HrRequestStatusLabel } from "@/lib/hr-types";
import { approveHrRequestAction, rejectHrRequestAction } from "@/server/actions/hr";

function PendingBadge({ status }: { status: HrRequestStatusLabel }) {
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

export function HrAccountRequestsView({ data }: { data: HrRequestListResult }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selectedId, setSelectedId] = useState(data.items[0]?.id ?? "");
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);

  const selected = useMemo(
    () => data.items.find((row) => row.id === selectedId) ?? data.items[0] ?? null,
    [data.items, selectedId],
  );

  function approve(row: HrRequestRow) {
    setError(null);
    startTransition(async () => {
      const result = await approveHrRequestAction(row.id);
      if (!result.ok) {
        setError(result.error ?? "Could not approve this request.");
        return;
      }
      setInviteUrl(result.inviteUrl ?? null);
      router.refresh();
    });
  }

  function reject(row: HrRequestRow) {
    if (!reason.trim()) {
      setError("A reason is required to reject.");
      return;
    }
    setError(null);
    setRejectOpen(true);
    setSelectedId(row.id);
  }

  return (
    <>
      <PageHeader
        title="HR Account Requests"
        subtitle={
          <span>
            <Link href="/super-admin/dashboard" className="hover:text-[#1a1a1a]">
              Dashboard
            </Link>
            {" / Pending approvals / HR account requests"}
          </span>
        }
      />

      {error ? (
        <div className="mb-3 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] text-[#b42318]">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <PayrollStatCard label="Pending" value={data.pending} />
        <PayrollStatCard label="Approved This Month" value={data.approvedThisMonth} />
        <PayrollStatCard label="Rejected This Month" value={data.rejectedThisMonth} />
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
                  {["Name", "Requested By", "Department", "Requested On", "Status", "Actions"].map(
                    (col) => (
                      <th
                        key={col}
                        className="py-3 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {data.items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[13px] text-muted">
                      No HR account requests.
                    </td>
                  </tr>
                ) : (
                  data.items.map((row) => (
                    <tr
                      key={row.id}
                      className={`border-b border-card-border/80 last:border-b-0 ${
                        selected?.id === row.id ? "bg-[#faf8f0]" : ""
                      }`}
                    >
                      <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                        {row.name}
                      </td>
                      <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.requestedBy}</td>
                      <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.department}</td>
                      <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.requestedOn}</td>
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
                            approve(row);
                          }}
                          disabled={row.status !== "Pending" || pending}
                          className="font-semibold text-accent hover:text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Approve
                        </button>
                        <span className="mx-1.5 text-muted-light">·</span>
                        <button
                          type="button"
                          onClick={() => reject(row)}
                          disabled={row.status !== "Pending" || pending}
                          className="font-semibold text-accent hover:text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="border-t border-card-border px-5 py-3 text-[12px] text-muted-light">
            Approving creates the HR record and login together. A reason is required to reject.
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
                  onClick={() => reject(selected)}
                  disabled={selected.status !== "Pending" || pending || !reason.trim()}
                  className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-4 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => approve(selected)}
                  disabled={selected.status !== "Pending" || pending}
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
                  onChange={(event) => setReason(event.target.value)}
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

      <ConfirmDialog
        open={rejectOpen && selected != null}
        title="Reject HR account request"
        body={
          selected
            ? `Reject ${selected.name}? This cannot be undone. Reason: ${reason.trim()}`
            : ""
        }
        confirmLabel="Reject"
        pending={pending}
        onClose={() => setRejectOpen(false)}
        onConfirm={() => {
          if (!selected) return;
          startTransition(async () => {
            const result = await rejectHrRequestAction({
              requestId: selected.id,
              reason: reason.trim(),
            });
            setRejectOpen(false);
            if (!result.ok) {
              setError(result.error ?? "Could not reject this request.");
              return;
            }
            setReason("");
            router.refresh();
          });
        }}
      />

      <InviteLinkDialog url={inviteUrl} onClose={() => setInviteUrl(null)} />
    </>
  );
}
