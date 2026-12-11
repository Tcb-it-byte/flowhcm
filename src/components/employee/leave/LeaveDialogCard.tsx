type LeaveDialogCardProps = {
  title: string;
  body: string;
  cancelLabel?: string | null;
  confirmLabel: string;
};

export function LeaveDialogCard({
  title,
  body,
  cancelLabel,
  confirmLabel,
}: LeaveDialogCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-5 shadow-sm">
      <h3 className="text-[16px] font-bold text-[#1a1a1a]">{title}</h3>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#444]">
        {body}
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {cancelLabel ? (
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            {cancelLabel}
          </button>
        ) : null}
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          {confirmLabel}
        </button>
      </div>
    </article>
  );
}
