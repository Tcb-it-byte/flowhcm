import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  documentCategories,
  documentVerificationStyles,
  documentsBanner,
  employeeDocuments,
} from "@/data/employee-documents";

export function MyDocumentsView() {
  return (
    <>
      <TopBar page="My Documents" />
      <PageHeading
        title="My Documents"
        actions={
          <Link
            href="/employee/documents/upload"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Upload document
          </Link>
        }
      />

      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#e6d89a] bg-[#fbf7e6] px-4 py-3">
        <p className="text-[12.5px] leading-relaxed text-[#5f5320]">
          {documentsBanner.text}
        </p>
        <Link
          href="/employee/documents/upload"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-[4px] bg-accent px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          {documentsBanner.cta}
        </Link>
      </div>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <div className="flex flex-wrap gap-2">
          {documentCategories.map((category) => {
            const active = category === "All";
            return (
              <button
                key={category}
                type="button"
                className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-[#e4ebe6] text-[#2f4f3f]"
                    : "bg-[#ececec] text-[#616161] hover:bg-[#e4e4e0]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2">
        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[980px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Document name</th>
                <th className="py-3 pr-3 font-semibold">Category</th>
                <th className="py-3 pr-3 font-semibold">Uploaded by</th>
                <th className="py-3 pr-3 font-semibold">Upload date</th>
                <th className="py-3 pr-3 font-semibold">Verification</th>
                <th className="py-3 pr-3 font-semibold">Expiry</th>
                <th className="py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employeeDocuments.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.name}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.category}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.uploadedBy}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.uploadDate}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${documentVerificationStyles[row.verification]}`}
                    >
                      {row.verification}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.expiry}
                  </td>
                  <td className="py-3">
                    <div className="flex flex-col gap-1.5">
                      <Link
                        href="/employee/documents/detail"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
