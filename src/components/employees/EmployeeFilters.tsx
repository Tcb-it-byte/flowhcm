"use client";

type EmployeeFiltersProps = {
  search: string;
  department: string;
  designation: string;
  status: string;
  employmentType: string;
  departments: readonly string[];
  designations: readonly string[];
  onSearchChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onDesignationChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onEmploymentTypeChange: (value: string) => void;
};

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

export function EmployeeFilters({
  search,
  department,
  designation,
  status,
  employmentType,
  departments,
  designations,
  onSearchChange,
  onDepartmentChange,
  onDesignationChange,
  onStatusChange,
  onEmploymentTypeChange,
}: EmployeeFiltersProps) {
  return (
    <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
        <label className="block xl:col-span-1">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Name, ID or email"
            className={`${fieldClass} placeholder:text-muted-light`}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Department
          </span>
          <select
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className={fieldClass}
          >
            <option value="All">All</option>
            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Designation
          </span>
          <select
            value={designation}
            onChange={(e) => onDesignationChange(e.target.value)}
            className={fieldClass}
          >
            <option value="All">All</option>
            {designations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Status
          </span>
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className={fieldClass}
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Employment Type
          </span>
          <select
            value={employmentType}
            onChange={(e) => onEmploymentTypeChange(e.target.value)}
            className={fieldClass}
          >
            <option value="All">All</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
          </select>
        </label>
      </div>
    </div>
  );
}
