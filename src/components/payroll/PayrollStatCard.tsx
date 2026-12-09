type PayrollStatCardProps = {
  label: string;
  value: string | number;
  accentTop?: boolean;
};

export function PayrollStatCard({
  label,
  value,
  accentTop = true,
}: PayrollStatCardProps) {
  return (
    <div
      className={`rounded-[4px] border border-card-border bg-card px-5 py-4 ${
        accentTop ? "border-t-[3px] border-t-accent" : ""
      }`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </p>
      <p className="mt-2 text-[28px] font-bold leading-none tracking-tight text-[#1a1a1a]">
        {value}
      </p>
    </div>
  );
}
