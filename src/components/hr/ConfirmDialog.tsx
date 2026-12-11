"use client";

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  pending = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="w-full max-w-md rounded-[4px] border border-card-border bg-card p-5"
      >
        <h2 id="confirm-dialog-title" className="text-[16px] font-bold text-[#1a1a1a]">
          {title}
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[#444]">{body}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {pending ? "Working…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
