"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrNewJobDefaults } from "@/data/hr-recruitment";

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent";

function Field({
  label,
  required,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

export function NewJobOpeningView() {
  const router = useRouter();

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          New Job Opening
        </h1>
        <Link
          href="/hr/recruitment/jobs"
          className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
        >
          Cancel
        </Link>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Job details</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Job title" required>
            <input className={fieldClass} defaultValue={hrNewJobDefaults.title} />
          </Field>
          <Field label="Department" required>
            <input
              className={fieldClass}
              defaultValue={hrNewJobDefaults.department}
            />
          </Field>
          <Field label="Employment type" required>
            <input
              className={fieldClass}
              defaultValue={hrNewJobDefaults.employmentType}
            />
          </Field>
          <Field label="Number of vacancies" required>
            <input
              className={fieldClass}
              defaultValue={hrNewJobDefaults.vacancies}
            />
          </Field>
          <Field label="Salary range (if approved)">
            <input
              className={fieldClass}
              defaultValue={hrNewJobDefaults.salaryRange}
            />
          </Field>
          <Field label="Application deadline">
            <input
              className={fieldClass}
              defaultValue={hrNewJobDefaults.deadline}
            />
          </Field>
          <Field label="Required skills" className="sm:col-span-2">
            <input className={fieldClass} defaultValue={hrNewJobDefaults.skills} />
          </Field>
          <Field label="Job description" required className="sm:col-span-2">
            <textarea
              className="min-h-[110px] w-full rounded-[4px] border border-card-border bg-white px-2.5 py-2 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
              placeholder="Responsibilities and requirements..."
              defaultValue={hrNewJobDefaults.description}
            />
          </Field>
          <Field label="Position status">
            <input className={fieldClass} defaultValue={hrNewJobDefaults.status} />
          </Field>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => router.push("/hr/recruitment/jobs")}
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Publish opening
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Save draft
          </button>
          <Link
            href="/hr/recruitment/jobs"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Cancel
          </Link>
        </div>
      </section>
    </>
  );
}
