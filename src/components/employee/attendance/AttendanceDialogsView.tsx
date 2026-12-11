import { AttendanceDialogCard } from "@/components/employee/attendance/AttendanceDialogCard";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { attendanceDialogs } from "@/data/employee-attendance-extra";

export function AttendanceDialogsView() {
  return (
    <>
      <TopBar page="Attendance Dialogs" />
      <PageHeading title="Attendance Dialogs" />

      <section className="rounded-[4px] bg-[#6b6758] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {attendanceDialogs.map((dialog) => (
            <AttendanceDialogCard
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
