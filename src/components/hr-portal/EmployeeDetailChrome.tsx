import Link from "next/link";
import { StatusBadge } from "@/components/hr-portal/StatusBadge";
import { hrEmployeeDetail } from "@/data/hr-portal";

type Tab = (typeof hrEmployeeDetail.tabs)[number];

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

function BackToDirectory() {
  return (
    <Link href="/hr/employees" className={outlineBtn}>
      Back to directory
    </Link>
  );
}

export function EmployeeDetailHeader({
  tab,
  onEdit,
}: {
  tab: Tab;
  onEdit?: () => void;
}) {
  const employee = hrEmployeeDetail;

  return (
    <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
      <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
        Employee · {employee.name}
      </h1>
      <div className="flex flex-wrap items-center gap-2">
        {tab === "Overview" ? (
          <>
            <button type="button" onClick={onEdit} className={primaryBtn}>
              Edit
            </button>
            <button type="button" className={outlineBtn}>
              Change attendance method
            </button>
            <button type="button" className={outlineBtn}>
              Request documents
            </button>
          </>
        ) : null}

        {tab === "Personal Information" || tab === "Employment" ? (
          <>
            <button type="button" onClick={onEdit} className={primaryBtn}>
              Edit
            </button>
            <BackToDirectory />
          </>
        ) : null}

        {tab === "Attendance" ? (
          <>
            <Link href="/hr/attendance" className={primaryBtn}>
              Open attendance
            </Link>
            <BackToDirectory />
          </>
        ) : null}

        {tab === "Leave" ? (
          <>
            <button type="button" className={outlineBtn}>
              Adjust balance
            </button>
            <BackToDirectory />
          </>
        ) : null}

        {tab === "Payroll" || tab === "Requests" || tab === "Activity History" ? (
          <BackToDirectory />
        ) : null}

        {tab === "Documents" ? (
          <>
            <button type="button" className={primaryBtn}>
              Request documents
            </button>
            <button type="button" className={outlineBtn}>
              Upload document
            </button>
            <BackToDirectory />
          </>
        ) : null}
      </div>
    </header>
  );
}

export function EmployeeProfileCard() {
  const employee = hrEmployeeDetail;

  return (
    <section className="rounded-[4px] border border-card-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sidebar text-[18px] font-bold text-white">
            {employee.initials}
          </div>
          <div className="min-w-0">
            <h2 className="text-[18px] font-bold text-[#1a1a1a]">
              {employee.name}
            </h2>
            <p className="mt-1 text-[12.5px] text-muted">
              {employee.id} · {employee.designation} — {employee.department}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status={employee.status} />
          <span className="inline-flex items-center rounded-[3px] bg-[#ececec] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#616161]">
            {employee.attendanceMethod}
          </span>
        </div>
      </div>
    </section>
  );
}

export function EmployeeDetailTabs({
  tab,
  onChange,
}: {
  tab: Tab;
  onChange: (tab: Tab) => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {hrEmployeeDetail.tabs.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
            tab === item
              ? "border border-[#c8e6c9] bg-[#e8f5e9] text-[#2e7d32]"
              : "border border-card-border bg-card text-muted hover:text-[#1a1a1a]"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
