"use client";

import Link from "next/link";
import { useState } from "react";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrCandidateDetail } from "@/data/hr-recruitment-detail";
import type { HrCandidateStage } from "@/data/hr-recruitment";

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none focus:border-accent";
const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

export function CandidateDetailView() {
  const candidate = hrCandidateDetail;
  const [stage, setStage] = useState<HrCandidateStage>(candidate.stage);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Candidate · {candidate.name}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={primaryBtn}>
            Move to next stage
          </button>
          <button type="button" className={outlineBtn}>
            Reject
          </button>
          <Link href="/hr/recruitment/candidates" className={outlineBtn}>
            Back
          </Link>
        </div>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
          Pipeline
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {candidate.stages.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStage(item)}
              className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                stage === item
                  ? "border border-[#c8e6c9] bg-[#e8f5e9] text-[#2e7d32]"
                  : "border border-card-border bg-[#f7f7f3] text-muted hover:text-[#1a1a1a]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-3">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Candidate information
          </h2>
          <dl className="mt-3 space-y-2.5 text-[12.5px]">
            {(
              [
                ["Email", candidate.info.email],
                ["Phone", candidate.info.phone],
                ["Position", candidate.info.position],
                ["Experience", candidate.info.experience],
                ["Skills", candidate.info.skills],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-3"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium text-[#1a1a1a]">
                  {value}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 pt-1">
              <dt className="text-muted">Resume</dt>
              <dd>
                <button type="button" className={outlineBtn.replace("h-9", "h-7")}>
                  Download
                </button>
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Interview feedback
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <p className="text-[12.5px] font-medium text-[#1a1a1a]">
              {candidate.feedback.header}
            </p>
            <PillBadge label={candidate.feedback.tone} tone="success" />
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            {candidate.feedback.body}
          </p>
          <button type="button" className={`${outlineBtn} mt-4`}>
            Add feedback
          </button>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Schedule interview
          </h2>
          <div className="mt-3 space-y-3">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                Interviewer
              </span>
              <input
                className={fieldClass}
                defaultValue={candidate.scheduleDefaults.interviewer}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                Date
              </span>
              <input
                className={fieldClass}
                defaultValue={candidate.scheduleDefaults.date}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                Time
              </span>
              <input
                className={fieldClass}
                defaultValue={candidate.scheduleDefaults.time}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                Notes
              </span>
              <textarea
                className="min-h-[72px] w-full rounded-[4px] border border-card-border bg-white px-2.5 py-2 text-[12.5px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={candidate.scheduleDefaults.notes}
              />
            </label>
          </div>
          <button type="button" className={`${primaryBtn} mt-4`}>
            Schedule
          </button>
        </section>
      </div>
    </>
  );
}
