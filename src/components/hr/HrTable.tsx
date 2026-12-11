import Link from "next/link";
import { StatusBadge } from "@/components/hr/StatusBadge";
import type { HrListItem } from "@/lib/hr-types";

export function HrTable({
  records,
  pendingId,
  onToggleStatus,
}: {
  records: HrListItem[];
  pendingId?: string | null;
  onToggleStatus: (record: HrListItem) => void;
}) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-card-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {[
                "HR ID",
                "Name",
                "Email",
                "Department",
                "Joined",
                "Status",
                "Last Login",
                "Actions",
              ].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-[13px] text-muted">
                  No HR accounts match these filters.
                </td>
              </tr>
            ) : (
              records.map((hr) => (
                <tr key={hr.id} className="border-b border-card-border/80 last:border-b-0">
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{hr.employeeNo}</td>
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {hr.firstName} {hr.lastName}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{hr.email}</td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{hr.department}</td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{hr.joinedLabel}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={hr.status} />
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{hr.lastLogin}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 text-[12.5px] font-semibold text-accent">
                      <Link
                        href={`/super-admin/hr/${hr.id}`}
                        className="hover:text-accent-hover"
                      >
                        View
                      </Link>
                      <span className="text-muted-light">·</span>
                      <Link
                        href={`/super-admin/hr/${hr.id}`}
                        className="hover:text-accent-hover"
                      >
                        Edit
                      </Link>
                      <span className="text-muted-light">·</span>
                      <button
                        type="button"
                        disabled={pendingId === hr.id}
                        onClick={() => onToggleStatus(hr)}
                        className="hover:text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {hr.status === "Active" ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
