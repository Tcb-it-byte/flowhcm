import { TopBar } from "@/components/hr-portal/TopBar";
import { hrAttendanceTimesheetDialogs } from "@/data/hr-timesheets";

function DialogCard({
  title,
  body,
  cancelLabel,
  confirmLabel,
}: {
  title: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-5 shadow-sm">
      <h3 className="text-[16px] font-bold text-[#1a1a1a]">{title}</h3>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#444]">
        {body}
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          {confirmLabel}
        </button>
      </div>
    </article>
  );
}

export function AttendanceDialogsView() {
  return (
    <>
      <TopBar />

      <header className="mb-4">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Attendance Dialogs
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">
          Confirmation dialogs used across attendance and timesheet flows.
        </p>
      </header>

      <section className="rounded-[4px] bg-[#6b6758] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {hrAttendanceTimesheetDialogs.map((dialog) => (
            <DialogCard
              key={dialog.id}
              title={dialog.title}
              body={dialog.body}
              cancelLabel={dialog.cancelLabel}
              confirmLabel={dialog.confirmLabel}
            />
          ))}
        </div>
      </section>
    </>
  );
}
