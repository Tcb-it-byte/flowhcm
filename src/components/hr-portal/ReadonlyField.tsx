const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a]";

export function ReadonlyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
      </span>
      <input className={fieldClass} value={value} readOnly />
    </label>
  );
}
