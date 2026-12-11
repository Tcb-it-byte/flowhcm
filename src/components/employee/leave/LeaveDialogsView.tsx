import { LeaveDialogCard } from "@/components/employee/leave/LeaveDialogCard";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { leaveDialogs } from "@/data/employee-leave-extra";

export function LeaveDialogsView() {
  return (
    <>
      <TopBar page="Leave Dialogs" />
      <PageHeading title="Leave Dialogs" />

      <section className="rounded-[4px] bg-[#6b6758] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {leaveDialogs.map((dialog) => (
            <LeaveDialogCard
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
