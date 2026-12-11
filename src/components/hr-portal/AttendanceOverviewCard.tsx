"use client";

import { useState } from "react";
import { hrAttendanceOverview } from "@/data/hr-portal";

const tabs = ["Daily", "Weekly", "Monthly"] as const;

function DonutChart() {
  const radius = 48;
  const stroke = 12;
  const circumference = 2 * Math.PI * radius;
  const total =
    hrAttendanceOverview.present +
    hrAttendanceOverview.absent +
    hrAttendanceOverview.leave;
  const present = (hrAttendanceOverview.present / total) * circumference;
  const absent = (hrAttendanceOverview.absent / total) * circumference;
  const leave = (hrAttendanceOverview.leave / total) * circumference;
  const gap = 1.2;

  return (
    <div className="relative h-[118px] w-[118px] shrink-0">
      <svg viewBox="0 0 130 130" className="h-full w-full -rotate-90">
        <circle
          cx="65"
          cy="65"
          r={radius}
          fill="none"
          stroke="#b5a31e"
          strokeWidth={stroke}
          strokeDasharray={`${present - gap} ${circumference - present + gap}`}
          strokeDashoffset={0}
        />
        <circle
          cx="65"
          cy="65"
          r={radius}
          fill="none"
          stroke="#3a3a3a"
          strokeWidth={stroke}
          strokeDasharray={`${absent - gap} ${circumference - absent + gap}`}
          strokeDashoffset={-present}
        />
        <circle
          cx="65"
          cy="65"
          r={radius}
          fill="none"
          stroke="#d5d5ce"
          strokeWidth={stroke}
          strokeDasharray={`${leave - gap} ${circumference - leave + gap}`}
          strokeDashoffset={-(present + absent)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[18px] font-bold leading-none text-[#1a1a1a]">
          {hrAttendanceOverview.presentRate}
        </span>
        <span className="mt-1 text-[10.5px] text-muted">Present</span>
      </div>
    </div>
  );
}

export function AttendanceOverviewCard() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Daily");
  const methodTotal = hrAttendanceOverview.ghl + hrAttendanceOverview.manual;
  const ghlPct = (hrAttendanceOverview.ghl / methodTotal) * 100;

  return (
    <section className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Attendance overview
        </h2>
        <div className="flex items-center gap-1 rounded-[4px] border border-card-border bg-[#fafaf7] p-0.5">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`rounded-[3px] px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                tab === item
                  ? "bg-white text-[#1a1a1a] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]"
                  : "text-muted hover:text-[#1a1a1a]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-start gap-5">
        <div className="flex items-start gap-4">
          <DonutChart />
          <ul className="flex flex-col gap-2 pt-2">
            <li className="flex items-center gap-2 text-[12px] text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Present ({hrAttendanceOverview.present})
            </li>
            <li className="flex items-center gap-2 text-[12px] text-muted">
              <span className="h-2 w-2 rounded-full bg-[#3a3a3a]" />
              Absent ({hrAttendanceOverview.absent})
            </li>
            <li className="flex items-center gap-2 text-[12px] text-muted">
              <span className="h-2 w-2 rounded-full bg-[#d5d5ce]" />
              Leave ({hrAttendanceOverview.leave})
            </li>
          </ul>
        </div>

        <ul className="min-w-[180px] flex-1 space-y-1.5">
          {hrAttendanceOverview.details.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-3 text-[12.5px]"
            >
              <span className="text-muted">{row.label}</span>
              <span className="font-semibold tabular-nums text-[#1a1a1a]">
                {row.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-card-border pt-3.5 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
            Weekly attendance %
          </p>
          <div className="mt-2.5 flex h-[72px] items-end gap-2">
            {hrAttendanceOverview.weekly.map((day) => (
              <div key={day.day} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-[3px] bg-accent/85"
                  style={{ height: `${Math.round((day.pct / 100) * 56)}px` }}
                />
                <span className="text-[10px] text-muted">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
            GHL vs Manual
          </p>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#ecece8]">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${ghlPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#1a1a1a]">
              GHL {hrAttendanceOverview.ghl}
            </span>
            <span className="font-medium text-[#1a1a1a]">
              Manual {hrAttendanceOverview.manual}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
