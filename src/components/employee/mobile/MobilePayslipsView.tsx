import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import { mobilePayslips } from "@/data/employee-mobile";

export function MobilePayslipsView() {
  return (
    <MobileChrome active="payslips">
      <div className="space-y-2.5">
        {mobilePayslips.map((slip) => (
          <section
            key={slip.period}
            className="rounded-[4px] border border-card-border bg-card px-4 py-4"
          >
            <p className="text-[15px] font-bold text-[#1a1a1a]">{slip.period}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[13px] text-[#1a1a1a]">
                Net salary{" "}
                <span className="font-bold">{slip.net}</span>
              </p>
              <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                {slip.status}
              </span>
            </div>
            {slip.showDownload ? (
              <button
                type="button"
                className="mt-4 flex h-10 w-full items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card text-[12.5px] font-semibold text-[#1a1a1a]"
              >
                Download PDF
              </button>
            ) : null}
          </section>
        ))}
      </div>
    </MobileChrome>
  );
}
