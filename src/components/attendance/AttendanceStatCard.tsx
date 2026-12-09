type AttendanceStatCardProps = {
  label: string;
  value: string | number;
};

export function AttendanceStatCard({ label, value }: AttendanceStatCardProps) {
  return (
    <div className="rounded-[4px] border border-card-border border-t-[3px] border-t-accent bg-card px-5 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </p>
      <p className="mt-2 text-[28px] font-bold leading-none tracking-tight text-[#1a1a1a]">
        {value}
      </p>
    </div>
  );
}
