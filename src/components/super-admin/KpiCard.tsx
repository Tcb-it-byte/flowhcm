type KpiCardProps = {
  label: string;
  value: string | number;
  hint?: string;
  compact?: boolean;
};

export function KpiCard({ label, value, hint, compact = false }: KpiCardProps) {
  if (compact) {
    return (
      <div className="rounded-[4px] border border-card-border bg-card px-3.5 py-3">
        <p className="text-[11.5px] font-medium leading-tight text-muted">{label}</p>
        <p className="mt-1.5 text-[20px] font-bold leading-none tracking-tight text-[#1a1a1a]">
          {value}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
      <p className="text-[12.5px] font-medium text-muted">{label}</p>
      <p className="mt-1.5 text-[30px] font-bold leading-none tracking-tight text-[#1a1a1a]">
        {value}
      </p>
      {hint ? <p className="mt-2 text-[11.5px] text-muted-light">{hint}</p> : null}
    </div>
  );
}
