import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { leaveRequestDetail } from "@/data/employee-leave-extra";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-[#fafaf7] px-3 text-[13px] text-[#1a1a1a]";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

const approvalStyles = {
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  plain: "text-muted",
} as const;

export function LeaveRequestDetailView() {
  return (
    <>
      <TopBar page="Leave Request" />
      <PageHeading
        title={leaveRequestDetail.title}
        actions={
          <>
            <Link
              href="/employee/leave/dialogs"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Cancel request
            </Link>
            <Link
              href="/employee/leave"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Back
            </Link>
          </>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Request details
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Leave type</span>
            <div className={fieldClass}>{leaveRequestDetail.leaveType}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Duration</span>
            <div className={fieldClass}>{leaveRequestDetail.duration}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Start date</span>
            <div className={fieldClass}>{leaveRequestDetail.startDate}</div>
          </label>
          <label className="block">
            <span className={labelClass}>End date</span>
            <div className={fieldClass}>{leaveRequestDetail.endDate}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Days</span>
            <div className={fieldClass}>{leaveRequestDetail.days}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Submitted</span>
            <div className={fieldClass}>{leaveRequestDetail.submitted}</div>
          </label>
          <label className="block sm:col-span-2">
            <span className={labelClass}>Reason</span>
            <div className={`${fieldClass} flex items-center`}>
              {leaveRequestDetail.reason}
            </div>
          </label>
          <label className="block">
            <span className={labelClass}>Supporting document</span>
            <div className={fieldClass}>
              {leaveRequestDetail.supportingDocument}
            </div>
          </label>
          <label className="block">
            <span className={labelClass}>Emergency contact</span>
            <div className={fieldClass}>
              {leaveRequestDetail.emergencyContact}
            </div>
          </label>
        </div>
      </section>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Approval status
          </h2>
          <ul className="mt-3">
            {leaveRequestDetail.approval.map((step, index) => (
              <li
                key={step.label}
                className={`flex items-center justify-between gap-3 py-3 ${
                  index < leaveRequestDetail.approval.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[13px] font-medium text-[#1a1a1a]">
                  {step.label}
                </span>
                {step.tone === "plain" ? (
                  <span className="text-[12.5px] text-muted">{step.tag}</span>
                ) : (
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${approvalStyles[step.tone]}`}
                  >
                    {step.tag}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
            {leaveRequestDetail.approvalNote}
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            HR comments
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            {leaveRequestDetail.hrComments}
          </p>
        </section>
      </div>
    </>
  );
}
