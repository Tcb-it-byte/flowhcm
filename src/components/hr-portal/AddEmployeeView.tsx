"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrAddEmployeeDefaults,
  hrAddEmployeeDocuments,
  hrFormSections,
} from "@/data/hr-portal";

type Step = "basics" | "rest";

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

function SectionCard({
  letter,
  title,
  hint,
  children,
}: {
  letter: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
        <span className="mr-1.5 text-muted">{letter}</span>
        {" "}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
      {hint ? <p className="mt-3 text-[11.5px] text-muted">{hint}</p> : null}
    </section>
  );
}

const docStatusStyles = {
  Uploaded: "bg-[#e8f5e9] text-[#2e7d32]",
  Pending: "bg-[#fff4d6] text-[#8a6a00]",
  Optional: "bg-[#ececec] text-[#616161]",
} as const;

export function AddEmployeeView() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("basics");
  const activeSectionIds =
    step === "basics"
      ? ["basic", "employment"]
      : ["attendance", "salary", "emergency", "documents"];

  function goToSection(id: (typeof hrFormSections)[number]["id"]) {
    if (id === "basic" || id === "employment") {
      setStep("basics");
      return;
    }
    setStep("rest");
  }

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Add Employee
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Save as draft
          </button>
          <Link
            href="/hr/employees"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Cancel
          </Link>
        </div>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
          Form sections
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {hrFormSections.map((section) => {
            const active = activeSectionIds.includes(section.id);
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => goToSection(section.id)}
                className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                  active
                    ? "border border-[#c8e6c9] bg-[#e8f5e9] text-[#2e7d32]"
                    : "border border-card-border bg-[#f7f7f3] text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {section.letter} {section.label}
              </button>
            );
          })}
        </div>
      </section>

      {step === "basics" ? (
        <div className="mt-2.5 space-y-2.5">
          <SectionCard letter="A" title="Basic information">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Field label="First name" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.firstName}
                />
              </Field>
              <Field label="Last name" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.lastName}
                />
              </Field>
              <Field label="Profile picture">
                <button
                  type="button"
                  className={`${fieldClass} text-left text-muted-light`}
                >
                  Upload photo
                </button>
              </Field>
              <Field label="Date of birth" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.dateOfBirth}
                />
              </Field>
              <Field label="Gender (if collected)">
                <select className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Prefer not to say</option>
                </select>
              </Field>
              <Field label="Phone number" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.phone}
                />
              </Field>
              <Field label="Personal email" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.personalEmail}
                />
              </Field>
              <Field label="Address">
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.address}
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard
            letter="B"
            title="Employment information"
            hint="Employee ID is checked for uniqueness when you continue."
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Field label="Employee ID" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.employeeId}
                />
              </Field>
              <Field label="Joining date" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.joiningDate}
                />
              </Field>
              <Field label="Department" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.department}
                />
              </Field>
              <Field label="Designation" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.designation}
                />
              </Field>
              <Field label="Reporting manager" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.reportingManager}
                />
              </Field>
              <Field label="Employment type" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.employmentType}
                />
              </Field>
              <Field label="Employment status" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.employmentStatus}
                />
              </Field>
              <Field label="Probation end date">
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.probationEndDate}
                />
              </Field>
              <Field label="Work location" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.workLocation}
                />
              </Field>
              <Field label="Assigned shift" required>
                <input
                  className={fieldClass}
                  defaultValue={hrAddEmployeeDefaults.assignedShift}
                />
              </Field>
            </div>
          </SectionCard>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setStep("rest")}
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-4 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Continue to attendance
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-2.5 space-y-2.5">
          <div className="grid grid-cols-1 gap-2.5 xl:grid-cols-2">
            <SectionCard
              letter="C"
              title="Attendance configuration"
              hint="Mapping must be unique and stable; names alone are never used. Manual employees skip the GHL fields."
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Attendance method" required>
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.attendanceMethod}
                  />
                </Field>
                <Field label="GHL external identifier">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.ghlExternalId}
                  />
                </Field>
                <Field label="Integration mapping">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.integrationMapping}
                  />
                </Field>
                <Field label="Attendance schedule">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.attendanceSchedule}
                  />
                </Field>
              </div>
            </SectionCard>

            <SectionCard letter="D" title="Salary information (salary permission)">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Basic salary">
                  <div className="relative">
                    <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[12.5px] text-muted">
                      $
                    </span>
                    <input className={`${fieldClass} pl-6`} placeholder="0.00" />
                  </div>
                </Field>
                <Field label="Salary structure">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.salaryStructure}
                  />
                </Field>
                <Field label="Allowances">
                  <input className={fieldClass} placeholder="Add allowance" />
                </Field>
                <Field label="Payment frequency">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.paymentFrequency}
                  />
                </Field>
                <Field label="Effective date">
                  <input
                    className={fieldClass}
                    defaultValue={hrAddEmployeeDefaults.effectiveDate}
                  />
                </Field>
              </div>
            </SectionCard>

            <SectionCard letter="E" title="Emergency contact">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Field label="Contact name">
                  <input className={fieldClass} placeholder="Name" />
                </Field>
                <Field label="Relationship">
                  <input className={fieldClass} placeholder="Relationship" />
                </Field>
                <Field label="Contact number">
                  <input className={fieldClass} placeholder="+92" />
                </Field>
              </div>
            </SectionCard>

            <SectionCard letter="F" title="Documents">
              <ul className="space-y-2">
                {hrAddEmployeeDocuments.map((doc) => (
                  <li
                    key={doc.label}
                    className="flex items-center justify-between gap-3 rounded-[4px] border border-card-border/80 px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-[#1a1a1a]">
                        {doc.label}
                      </p>
                      <span
                        className={`mt-1 inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${docStatusStyles[doc.status]}`}
                      >
                        {doc.status}
                      </span>
                    </div>
                    {doc.status !== "Uploaded" ? (
                      <button
                        type="button"
                        className="inline-flex h-7 shrink-0 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                      >
                        Upload
                      </button>
                    ) : null}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => router.push("/hr/employees/EMP-0156")}
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-4 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Create employee
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Save as draft
            </button>
            <Link
              href="/hr/employees"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Cancel
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
