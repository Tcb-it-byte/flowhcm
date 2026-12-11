import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  documentDetail,
  documentVerificationStyles,
} from "@/data/employee-documents";

export function DocumentDetailView() {
  return (
    <>
      <TopBar page="Document" />
      <PageHeading
        title={documentDetail.title}
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Download
            </button>
            <Link
              href="/employee/documents/upload"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Replace
            </Link>
            <Link
              href="/employee/documents"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Back
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Preview</h2>
          <div className="mt-4 flex min-h-[360px] items-center justify-center rounded-[4px] border border-dashed border-card-border bg-[#fafaf7] px-4">
            <p className="text-[13px] text-muted">
              Document preview (authenticated view)
            </p>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Details</h2>
          <ul className="mt-3">
            {[
              { label: "Category", value: documentDetail.category },
              { label: "Uploaded by", value: documentDetail.uploadedBy },
              { label: "Upload date", value: documentDetail.uploadDate },
            ].map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-3 border-b border-card-border py-3"
              >
                <span className="text-[12.5px] text-muted">{item.label}</span>
                <span className="text-right text-[13px] font-semibold text-[#1a1a1a]">
                  {item.value}
                </span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3">
              <span className="text-[12.5px] text-muted">Verification</span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${documentVerificationStyles[documentDetail.verification]}`}
              >
                {documentDetail.verification}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-3">
              <span className="text-[12.5px] text-muted">Expiry</span>
              <span className="text-[13px] font-semibold text-[#1a1a1a]">
                {documentDetail.expiry}
              </span>
            </li>
          </ul>
          <p className="mt-3 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
            {documentDetail.note}
          </p>
        </section>
      </div>
    </>
  );
}
