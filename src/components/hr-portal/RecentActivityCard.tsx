import { hrRecentActivity } from "@/data/hr-portal";

export function RecentActivityCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Recent activity</h2>

      <ul className="mt-3">
        {hrRecentActivity.map((item, index) => (
          <li
            key={`${item.text}-${item.time}`}
            className={`flex items-start justify-between gap-3 py-2.5 ${
              index !== hrRecentActivity.length - 1
                ? "border-b border-card-border/80"
                : ""
            }`}
          >
            <div className="flex items-start gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="text-[12.5px] font-medium leading-snug text-[#1a1a1a]">
                {item.text}
              </span>
            </div>
            <span className="shrink-0 pt-0.5 text-[11.5px] text-muted-light">
              {item.time}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
