export function PayrollOverviewCard() {
  return (
    <section className="flex h-full flex-col rounded-[4px] bg-dark-card p-4 text-white">
      <h2 className="text-[13px] font-semibold text-white/90">Payroll Overview</h2>

      <p className="mt-5 text-[32px] font-bold leading-none tracking-tight text-accent">
        $125,000
      </p>
      <p className="mt-2 text-[11.5px] text-white/55">Estimated monthly payroll</p>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-[11.5px]">
          <span className="text-white/70">Payment completion</span>
          <span className="font-medium text-white/90">0%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-0 rounded-full bg-accent" />
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <span className="inline-flex items-center rounded-full border border-white/20 px-2.5 py-1 text-[10.5px] font-medium text-white/80">
          Pending approval
        </span>
        <button
          type="button"
          className="rounded-[4px] bg-accent px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.07em] text-white transition-colors hover:bg-accent-hover"
        >
          Review
        </button>
      </div>
    </section>
  );
}
