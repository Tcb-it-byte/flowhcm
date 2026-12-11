"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  documentRules,
  documentUploadDefaults,
} from "@/data/employee-documents";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function UploadDocumentView() {
  return (
    <>
      <TopBar page="Upload Document" />
      <PageHeading
        title="Upload Document"
        actions={
          <Link
            href="/employee/documents"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Document details
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Document category *</span>
                <input
                  className={fieldClass}
                  defaultValue={documentUploadDefaults.category}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Document name *</span>
                <input
                  className={fieldClass}
                  defaultValue={documentUploadDefaults.name}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>File *</span>
              <span className="flex min-h-[96px] cursor-pointer items-center justify-center rounded-[4px] border border-dashed border-card-border bg-[#fafaf7] px-3 text-[13px] text-muted">
                Drop a file here or browse
                <input type="file" className="sr-only" />
              </span>
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Issue date</span>
                <input
                  className={fieldClass}
                  defaultValue={documentUploadDefaults.issueDate}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Expiry date</span>
                <input
                  className={fieldClass}
                  defaultValue={documentUploadDefaults.expiryDate}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Notes</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={documentUploadDefaults.notes}
              />
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Upload document
              </button>
              <Link
                href="/employee/documents"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Document rules
          </h2>
          <ul className="mt-3">
            {documentRules.map((rule, index) => (
              <li
                key={rule}
                className={`py-2.5 text-[13px] text-[#1a1a1a] ${
                  index < documentRules.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                {rule}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
