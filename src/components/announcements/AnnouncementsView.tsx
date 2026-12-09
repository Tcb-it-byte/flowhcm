"use client";

import { useState } from "react";
import { AnnouncementStatusBadge } from "@/components/announcements/AnnouncementStatusBadge";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  announcementAudiences,
  announcementPriorities,
  announcementRecords,
  announcementStatuses,
} from "@/data/announcements";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

export function AnnouncementsView() {
  const [audience, setAudience] = useState<string>("All employees");
  const [priority, setPriority] = useState<string>("Normal");
  const [status, setStatus] = useState<string>("Draft");

  return (
    <>
      <PageHeader
        title="Announcements"
        subtitle="Communicate with employees and HR"
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Save Draft
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Publish
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 pb-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Create Announcement
          </h2>

          <div className="mt-4 space-y-3.5">
            <label className="block">
              <span className={labelClass}>Title</span>
              <input type="text" className={fieldClass} />
            </label>

            <label className="block">
              <span className={labelClass}>Description</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
              />
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Attachment</span>
                <span
                  className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
                >
                  Choose file
                  <input type="file" className="sr-only" />
                </span>
              </label>

              <label className="block">
                <span className={labelClass}>Audience</span>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className={fieldClass}
                >
                  {announcementAudiences.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className={labelClass}>Publish Date</span>
                <input type="text" className={fieldClass} />
              </label>

              <label className="block">
                <span className={labelClass}>Expiry Date</span>
                <input type="text" className={fieldClass} />
              </label>

              <label className="block">
                <span className={labelClass}>Priority</span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={fieldClass}
                >
                  {announcementPriorities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className={labelClass}>Status</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={fieldClass}
                >
                  {announcementStatuses.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <p className="mt-4 text-[12px] text-muted-light">
            Audience: all employees, HR only, selected departments or selected
            employees.
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Manage Announcements
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  <th className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Title
                  </th>
                  <th className="py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {announcementRecords.map((row) => (
                  <tr
                    key={row.title}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.title}
                    </td>
                    <td className="py-3.5">
                      <AnnouncementStatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
        </section>
      </div>
    </>
  );
}
