import Link from "next/link";
import { MetricCard } from "@/components/hr-portal/MetricCard";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrHiringPipeline,
  hrRecruitmentMetrics,
  hrUpcomingInterviews,
} from "@/data/hr-recruitment";

export function RecruitmentDashboardView() {
  const maxCount = hrHiringPipeline[0]?.count ?? 1;

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Recruitment Dashboard
        </h1>
        <Link
          href="/hr/recruitment/jobs/new"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Post job opening
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {hrRecruitmentMetrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Hiring pipeline
          </h2>
          <ul className="mt-4 space-y-2.5">
            {hrHiringPipeline.map((stage) => (
              <li key={stage.label} className="grid grid-cols-[110px_1fr_36px] items-center gap-3">
                <span className="text-[12.5px] text-muted">{stage.label}</span>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#ecece8]">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{
                      width: `${Math.max((stage.count / maxCount) * 100, 4)}%`,
                    }}
                  />
                </div>
                <span className="text-right text-[12.5px] font-semibold tabular-nums text-[#1a1a1a]">
                  {stage.count}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Upcoming interviews
          </h2>
          <ul className="mt-3">
            {hrUpcomingInterviews.map((item, index) => (
              <li
                key={item.name}
                className={`flex items-start justify-between gap-3 py-2.5 ${
                  index !== hrUpcomingInterviews.length - 1
                    ? "border-b border-card-border/80"
                    : ""
                }`}
              >
                <div>
                  <p className="text-[12.5px] font-semibold text-[#1a1a1a]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted">{item.role}</p>
                </div>
                <span className="shrink-0 text-[12px] text-muted-light">
                  {item.when}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
