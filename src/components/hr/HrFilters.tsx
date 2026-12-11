"use client";

type HrFiltersProps = {
  search: string;
  department: string;
  status: string;
  departments: { id: string; name: string }[];
  onSearchChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

export function HrFilters({
  search,
  department,
  status,
  departments,
  onSearchChange,
  onDepartmentChange,
  onStatusChange,
}: HrFiltersProps) {
  return (
    <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Name, ID or email"
            className="h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Department
          </span>
          <select
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
          >
            <option value="All">All</option>
            {departments.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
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
            className="h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>
      </div>
    </div>
  );
}
