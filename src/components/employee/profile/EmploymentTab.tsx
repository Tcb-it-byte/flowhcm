import { employeeProfileEmployment } from "@/data/employee-profile";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-[#fafaf7] px-3 text-[13px] text-[#1a1a1a]";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function EmploymentTab() {
  const data = employeeProfileEmployment;

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
        Employment information
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Employee ID</span>
          <div className={fieldClass}>{data.employeeId}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Designation</span>
          <div className={fieldClass}>{data.designation}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Department</span>
          <div className={fieldClass}>{data.department}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Reporting manager</span>
          <div className={fieldClass}>{data.reportingManager}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Joining date</span>
          <div className={fieldClass}>{data.joiningDate}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Employment type</span>
          <div className={fieldClass}>{data.employmentType}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Employment status</span>
          <div className={fieldClass}>{data.employmentStatus}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Work location</span>
          <div className={fieldClass}>{data.workLocation}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Assigned shift</span>
          <div className={fieldClass}>{data.assignedShift}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Attendance method</span>
          <div className={fieldClass}>{data.attendanceMethod}</div>
        </label>
      </div>

      <p className="mt-4 text-[11.5px] text-muted">{data.footer}</p>
    </section>
  );
}
