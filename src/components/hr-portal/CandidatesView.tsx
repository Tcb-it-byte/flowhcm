"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrCandidatePipeline,
  hrCandidates,
  type HrCandidateStage,
} from "@/data/hr-recruitment";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function stageTone(stage: HrCandidateStage): PillTone {
  if (stage === "Interview") return "warning";
  if (stage === "Selected" || stage === "Hired" || stage === "Offer sent") {
    return "success";
  }
  return "neutral";
}

export function CandidatesView() {
  // Figma shows Interview highlighted with a mixed stage table; start unfiltered.
  const [stage, setStage] = useState<HrCandidateStage | "All">("All");
  const [highlight, setHighlight] = useState<HrCandidateStage>("Interview");

  const filtered = useMemo(() => {
    if (stage === "All") return hrCandidates;
    return hrCandidates.filter((candidate) => candidate.stage === stage);
  }, [stage]);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Candidates
        </h1>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Add candidate
        </button>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Pipeline</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {hrCandidatePipeline.map((item) => {
            const active =
              stage === item.stage ||
              (stage === "All" && highlight === item.stage);
            return (
              <button
                key={item.stage}
                type="button"
                onClick={() => {
                  setHighlight(item.stage);
                  setStage((current) =>
                    current === item.stage ? "All" : item.stage,
                  );
                }}
                className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                  active
                    ? "border border-[#c8e6c9] bg-[#e8f5e9] text-[#2e7d32]"
                    : "border border-card-border bg-[#f7f7f3] text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {item.stage}
                {item.count != null ? ` ${item.count}` : ""}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Candidates
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Name",
                  "Position",
                  "Experience",
                  "Skills",
                  "Stage",
                  "Applied",
                  "Action",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {candidate.name}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {candidate.position}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {candidate.experience}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {candidate.skills}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={candidate.stage}
                      tone={stageTone(candidate.stage)}
                    />
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {candidate.applied}
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/hr/recruitment/candidates/${candidate.id}`}
                      className={rowBtn}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-[12.5px] text-muted"
                  >
                    No candidates in this stage.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
