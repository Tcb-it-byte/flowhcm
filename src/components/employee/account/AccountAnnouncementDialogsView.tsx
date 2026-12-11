import { LeaveDialogCard } from "@/components/employee/leave/LeaveDialogCard";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { accountAnnouncementDialogs } from "@/data/employee-account-dialogs";

export function AccountAnnouncementDialogsView() {
  return (
    <>
      <TopBar page="Dialogs" />
      <PageHeading title="Account and Announcement Dialogs" />

      <section className="rounded-[4px] bg-[#6b6758] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {accountAnnouncementDialogs.map((dialog) => (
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
