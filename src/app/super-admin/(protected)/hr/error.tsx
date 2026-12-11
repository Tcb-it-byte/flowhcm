"use client";

export default function HrRouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-4 py-4 text-[13px] text-[#b42318]">
      <p>Could not load this page.</p>
      <button type="button" onClick={reset} className="mt-3 text-[12.5px] font-semibold underline">
        Retry
      </button>
    </div>
  );
}
