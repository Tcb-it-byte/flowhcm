import Link from "next/link";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { hrEmployeeDetail } from "@/data/hr-portal";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function leaveStatusTone(status: string): PillTone {
  if (status === "Approved") return "success";
  if (status === "Rejected") return "neutral";
  return "warning";
}

function attendanceStatusTone(status: string): PillTone {
  if (status === "Present") return "success";
  if (status === "Incomplete") return "warning";
  if (status === "Late") return "warning";
  return "neutral";
}

function documentTone(status: string): PillTone {
  if (status === "Verified") return "success";
  if (status === "Expired") return "danger";
  if (status === "Replacement required") return "warning";
  return "warning";
}

function requestTone(status: string): PillTone {
  if (status === "Fallback active") return "warning";
  if (status === "In progress") return "warning";
  return "warning";
}

export function AttendanceTab() {
  const { attendanceTracking, attendanceHistory } = hrEmployeeDetail;

  return (
    <div className="mt-3 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.3fr)]">
      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Tracking configuration
        </h3>
        <dl className="mt-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Method</dt>
            <dd>
              <PillBadge label={attendanceTracking.method} tone="neutral" />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">GHL external ID</dt>
            <dd className="font-medium text-[#1a1a1a]">
              {attendanceTracking.ghlExternalId}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Mapping status</dt>
            <dd>
              <PillBadge
                label={attendanceTracking.mappingStatus}
                tone="success"
              />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Schedule</dt>
            <dd className="font-semibold text-[#1a1a1a]">
              {attendanceTracking.schedule}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Fallback</dt>
            <dd>
              <PillBadge
                label={attendanceTracking.fallback}
                tone="warning"
              />
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={rowBtn.replace("h-7", "h-9")}>
            Change attendance method
          </button>
          <Link href="/hr/attendance" className={rowBtn.replace("h-7", "h-9")}>
            View GHL events
          </Link>
        </div>
      </section>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
            Attendance history
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Date", "Start", "End", "Net", "Source", "Status"].map(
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
              {attendanceHistory.map((row) => (
                <tr
                  key={row.date}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.start}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.end}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.net}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.source}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={attendanceStatusTone(row.status)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function LeaveTab() {
  const { leaveBalances, leaveHistory } = hrEmployeeDetail;

  return (
    <div className="mt-3 space-y-2.5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {leaveBalances.map((item) => (
          <div
            key={item.label}
            className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
          >
            <p className="text-[12.5px] font-medium text-muted">{item.label}</p>
            <p className="mt-2 text-[20px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
            Leave history
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Request", "Type", "Dates", "Days", "Status", ""].map(
                  (col, index) => (
                    <th
                      key={`${col}-${index}`}
                      className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                    >
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {leaveHistory.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.id}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.type}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.dates}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.days}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={leaveStatusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <button type="button" className={rowBtn}>
                      {row.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function PayrollTab() {
  const { payrollStructure, payrollHistory } = hrEmployeeDetail;

  return (
    <div className="mt-3 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Salary structure (salary permission)
        </h3>
        <ul className="mt-3">
          {payrollStructure.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-3 border-b border-card-border/80 py-2.5 text-[12.5px] last:border-b-0"
            >
              <span className="text-muted">{row.label}</span>
              <span className="font-semibold text-[#1a1a1a]">{row.value}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-4 inline-flex h-9 items-center rounded-[4px] border border-card-border bg-white px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
        >
          Propose change
        </button>
        <p className="mt-3 text-[11.5px] text-muted">
          Changes outside HR limits go to Super Admin.
        </p>
      </section>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
            Payroll history
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Month", "Gross", "Deductions", "Net", "Status"].map((col) => (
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
              {payrollHistory.map((row) => (
                <tr
                  key={row.month}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.month}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.gross}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.deductions}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.net}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge label={row.status} tone="success" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function DocumentsTab() {
  const { documents } = hrEmployeeDetail;

  return (
    <section className="mt-3 overflow-hidden rounded-[4px] border border-card-border bg-card">
      <div className="border-b border-card-border px-4 py-3">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Employee documents
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Document", "Category", "Verification", "Expiry", "Actions"].map(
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
            {documents.map((row) => (
              <tr
                key={row.name}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                  {row.name}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.category}
                </td>
                <td className="px-4 py-3.5">
                  <PillBadge
                    label={row.verification}
                    tone={documentTone(row.verification)}
                  />
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.expiry}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {row.actions.map((action) => (
                      <button key={action} type="button" className={rowBtn}>
                        {action}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RequestsTab() {
  const { requests } = hrEmployeeDetail;

  return (
    <section className="mt-3 overflow-hidden rounded-[4px] border border-card-border bg-card">
      <div className="border-b border-card-border px-4 py-3">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Employee requests
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {[
                "Request",
                "Type",
                "Linked record",
                "Status",
                "Updated",
                "",
              ].map((col, index) => (
                <th
                  key={`${col}-${index}`}
                  className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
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
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                  {row.id}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.type}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.linkedRecord}
                </td>
                <td className="px-4 py-3.5">
                  <PillBadge
                    label={row.status}
                    tone={requestTone(row.status)}
                  />
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.updated}
                </td>
                <td className="px-4 py-3.5">
                  <button type="button" className={rowBtn}>
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-card-border px-4 py-3 text-[11.5px] text-muted">
        Requests stay linked to their original module records.
      </p>
    </section>
  );
}

export function ActivityHistoryTab() {
  const { activityHistory } = hrEmployeeDetail;

  return (
    <section className="mt-3 overflow-hidden rounded-[4px] border border-card-border bg-card">
      <div className="border-b border-card-border px-4 py-3">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">Audit trail</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Date", "Action", "By", "Previous", "New", "Reason"].map(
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
            {activityHistory.map((row) => (
              <tr
                key={`${row.date}-${row.action}`}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.date}
                </td>
                <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                  {row.action}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.by}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.previous}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.next}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-card-border px-4 py-3 text-[11.5px] text-muted">
        Audit records cannot be edited or deleted by HR.
      </p>
    </section>
  );
}
