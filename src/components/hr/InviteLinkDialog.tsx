"use client";

import { useState } from "react";

export function InviteLinkDialog({
  url,
  title = "Invitation link",
  onClose,
}: {
  url: string | null;
  title?: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  if (!url) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url!);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="invite-dialog-title"
        className="w-full max-w-lg rounded-[4px] border border-card-border bg-card p-5"
      >
        <h2 id="invite-dialog-title" className="text-[16px] font-bold text-[#1a1a1a]">
          {title}
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[#444]">
          Share this link so they can set a password. It expires in 72 hours and works once.
        </p>
        <input
          readOnly
          value={url}
          className="mt-4 h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[12.5px] text-[#1a1a1a]"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
