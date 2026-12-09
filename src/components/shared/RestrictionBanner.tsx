export function RestrictionBanner({ children }: { children: string }) {
  return (
    <div className="rounded-[4px] border border-accent/50 bg-[#f8f4df] px-4 py-3 text-[12.5px] leading-relaxed text-[#5c5318]">
      {children}
    </div>
  );
}
