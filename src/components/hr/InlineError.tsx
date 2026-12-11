"use client";

import { useRouter } from "next/navigation";

export function InlineError({ message }: { message: string }) {
  const router = useRouter();

  return (
    <div className="rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-4 py-4 text-[13px] text-[#b42318]">
      <p>{message}</p>
      <button
        type="button"
        onClick={() => router.refresh()}
        className="mt-3 text-[12.5px] font-semibold underline"
      >
        Retry
      </button>
    </div>
  );
}
