const departments = [
  { name: "Construction / Field", count: 14 },
  { name: "Operations", count: 12 },
  { name: "Sales & Marketing", count: 7 },
  { name: "Finance", count: 4 },
  { name: "Admin", count: 4 },
  { name: "HR", count: 3 },
  { name: "Support", count: 3 },
  { name: "Management", count: 1 },
];

const maxCount = Math.max(...departments.map((d) => d.count));

export function HeadcountCard() {
  return (
    <section className="h-full rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Headcount by Department</h2>

      <ul className="mt-4 space-y-2.5">
        {departments.map((dept) => (
          <li key={dept.name} className="grid grid-cols-[138px_1fr_24px] items-center gap-2.5">
            <span className="truncate text-[11.5px] text-muted">{dept.name}</span>
            <div className="h-2 overflow-hidden rounded-[2px] bg-[#ecece6]">
              <div
                className="h-full rounded-[2px] bg-accent"
                style={{ width: `${(dept.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="text-right text-[11.5px] font-semibold tabular-nums text-[#1a1a1a]">
              {dept.count}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
