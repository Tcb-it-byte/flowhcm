import Link from "next/link";
import type { EmployeeRecord } from "@/data/employees";
import { EmployeeStatusBadge } from "@/components/employees/EmployeeStatusBadge";

export function EmployeeTable({ records }: { records: EmployeeRecord[] }) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-card-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {[
                "ID",
                "Employee",
                "Department",
                "Designation",
                "Type",
                "Status",
                "Assigned HR",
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
            {records.map((employee) => (
              <tr
                key={employee.id}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{employee.id}</td>
                <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                  {employee.name}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {employee.department}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {employee.designation}
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">{employee.type}</td>
                <td className="px-4 py-3.5">
                  <EmployeeStatusBadge status={employee.status} />
                </td>
                <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                  {employee.assignedHr ?? "—"}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1 text-[12.5px] font-semibold text-accent">
                    <Link
                      href={`/super-admin/employees/${employee.id}`}
                      className="hover:text-accent-hover"
                    >
                      View
                    </Link>
                    <span className="text-muted-light">·</span>
                    <button type="button" className="hover:text-accent-hover">
                      Edit
                    </button>
                    <span className="text-muted-light">·</span>
                    <button type="button" className="hover:text-accent-hover">
                      Attendance
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
