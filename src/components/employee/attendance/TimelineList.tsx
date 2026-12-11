import type { TimelineEvent } from "@/data/employee-attendance";
import { timelineTagStyles } from "@/data/employee-attendance";

type TimelineListProps = {
  events: readonly TimelineEvent[];
  footer?: string;
};

export function TimelineList({ events, footer }: TimelineListProps) {
  return (
    <div>
      <ul>
        {events.map((event, index) => (
          <li
            key={`${event.time}-${event.label}-${index}`}
            className={`flex items-center justify-between gap-4 py-3.5 ${
              index < events.length - 1 ? "border-b border-card-border" : ""
            }`}
          >
            <div className="flex min-w-0 items-baseline gap-5">
              <span className="w-[72px] shrink-0 text-[13px] font-semibold tabular-nums text-[#1a1a1a]">
                {event.time}
              </span>
              <span className="text-[13px] text-[#1a1a1a]">{event.label}</span>
            </div>
            <span
              className={`shrink-0 rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${timelineTagStyles[event.tone]}`}
            >
              {event.tag}
            </span>
          </li>
        ))}
      </ul>
      {footer ? (
        <p className="mt-3 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
          {footer}
        </p>
      ) : null}
    </div>
  );
}
