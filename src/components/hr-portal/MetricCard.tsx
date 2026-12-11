import type { HrMetric } from "@/data/hr-portal";

const badgeStyles = {
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  warning: "bg-[#fff4d6] text-[#8a6a00]",
  neutral: "bg-[#ececec] text-[#616161]",
} as const;

export function MetricCard({ label, value, badge }: HrMetric) {
  return (
    <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
      <p className="text-[12.5px] font-medium text-muted">{label}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <p className="text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
          {value}
        </p>
        {badge ? (
          <span
            className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${badgeStyles[badge.tone]}`}
          >
            {badge.label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
