"use client";

import { useState } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  reportBuilderDefaults,
  reportCategories,
  reportDepartments,
} from "@/data/reports";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

export function ReportsAnalyticsView() {
  const [category, setCategory] = useState<string>(
    reportBuilderDefaults.category,
  );
  const [department, setDepartment] = useState<string>(
    reportBuilderDefaults.department,
  );
  const [from, setFrom] = useState<string>(reportBuilderDefaults.from);
  const [to, setTo] = useState<string>(reportBuilderDefaults.to);
  const [formats, setFormats] = useState({
    pdf: reportBuilderDefaults.formats.pdf as boolean,
    excel: reportBuilderDefaults.formats.excel as boolean,
    csv: reportBuilderDefaults.formats.csv as boolean,
  });

  return (
    <>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Figures come from actual records"
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {reportCategories.map((item) => (
          <div
            key={item.id}
            className="rounded-[4px] border border-card-border border-t-[3px] border-t-accent bg-card px-4 py-4"
          >
            <p className="text-[13px] font-bold text-[#1a1a1a]">{item.label}</p>
            <p className="mt-1.5 text-[12px] leading-snug text-muted">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-5">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Report Builder
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Report Category
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={fieldClass}
            >
              {reportCategories.map((item) => (
                <option key={item.id} value={item.option}>
                  {item.option}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Department
            </span>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={fieldClass}
            >
              {reportDepartments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              From
            </span>
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              To
            </span>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className={fieldClass}
            />
          </label>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Export Format
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                ["pdf", "PDF"],
                ["excel", "Excel"],
                ["csv", "CSV"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]"
              >
                <input
                  type="checkbox"
                  checked={formats[key]}
                  onChange={(e) =>
                    setFormats((prev) => ({ ...prev, [key]: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="mt-5 inline-flex h-10 items-center rounded-[4px] bg-accent px-4 text-[12.5px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Generate Report
        </button>

        <p className="mt-4 text-[12px] text-muted-light">
          General workforce exports never include salary.
        </p>
      </section>
    </>
  );
}
