"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/hr/FormField";
import { PageHeader } from "@/components/super-admin/PageHeader";

export default function AddEmployeePage() {
  const router = useRouter();
  const [onProbation, setOnProbation] = useState(false);
  const [sendInvitation, setSendInvitation] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/super-admin/employees");
  }

  return (
    <>
      <PageHeader
        title="Add Employee"
        subtitle={
          <span>
            <Link href="/super-admin/employees" className="hover:text-[#1a1a1a]">
              Employee Management
            </Link>
            {" / Add Employee"}
          </span>
        }
        actions={
          <>
            <Link
              href="/super-admin/employees"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Cancel
            </Link>
            <button
              type="submit"
              form="add-employee-form"
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Create Employee
            </button>
          </>
        }
      />

      <form
        id="add-employee-form"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_280px]"
      >
        <div className="space-y-3">
          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Personal Details
            </h2>
            <div className="mt-4 space-y-3">
              <FormField
                name="fullLegalName"
                label="Full Legal Name"
                placeholder="Full legal name"
                required
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField
                  name="dateOfBirth"
                  type="date"
                  label="Date of Birth"
                  required
                />
                <FormField
                  name="phone"
                  label="Phone"
                  placeholder="+92 300 0000000"
                  required
                />
                <FormField
                  name="personalEmail"
                  type="email"
                  label="Personal Email"
                  placeholder="name@email.com"
                  required
                />
                <FormField
                  name="emergencyContactName"
                  label="Emergency Contact Name"
                  placeholder="Contact name"
                />
              </div>
              <FormField
                name="residentialAddress"
                label="Residential Address"
                placeholder="Street, city, postal code"
              />
              <FormField
                name="emergencyContactPhone"
                label="Emergency Contact Phone"
                placeholder="+92 300 0000000"
              />
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Employment Details
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                name="employeeId"
                label="Employee ID"
                placeholder="EMP-0009"
                required
              />
              <FormField
                name="jobTitle"
                label="Job Title"
                placeholder="Job title"
                required
              />
              <FormField
                name="department"
                label="Department"
                placeholder="Department"
                required
              />
              <FormField
                name="designation"
                label="Designation"
                placeholder="Designation"
                required
              />
              <FormField
                name="reportingManager"
                label="Reporting Manager"
                placeholder="Manager name"
              />
              <FormField
                name="assignedHr"
                label="Assigned HR"
                placeholder="HR name"
              />
              <FormField
                name="employmentType"
                label="Employment Type"
                placeholder="Full-time"
                defaultValue="Full-time"
                required
              />
              <FormField
                name="joiningDate"
                type="date"
                label="Joining Date"
                required
              />
              <FormField
                name="contractEndDate"
                type="date"
                label="Contract End Date"
              />
              <FormField
                name="workLocation"
                label="Work Location"
                placeholder="Office / site"
              />
            </div>
            <label className="mt-4 flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                checked={onProbation}
                onChange={(e) => setOnProbation(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Employee is on probation
            </label>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Account
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                name="loginEmail"
                type="email"
                label="Login Email"
                placeholder="name@company.com"
                required
              />
              <FormField
                name="role"
                label="Role"
                defaultValue="Employee"
                readOnly
              />
            </div>
            <label className="mt-4 flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                checked={sendInvitation}
                onChange={(e) => setSendInvitation(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Send invitation email
            </label>
          </section>
        </div>

        <aside className="space-y-3 xl:sticky xl:top-5 xl:self-start">
          <section className="rounded-[4px] border border-card-border bg-card p-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Documents
            </h2>
            <div className="mt-3 flex min-h-[96px] items-center justify-center rounded-[4px] border border-dashed border-card-border bg-[#fafaf7] px-3 text-center text-[12.5px] text-muted">
              Upload ID, contract, certificates
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted-light">
              Stored privately with controlled access.
            </p>
          </section>

          <section className="rounded-[4px] border border-card-border bg-[#f0efe8] p-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Salary
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#444]">
              Salary is set up after the employee is created, from the Salary &amp;
              Payroll tab. It needs the separate salary permission.
            </p>
          </section>

          <section className="rounded-[4px] border border-card-border bg-[#f0efe8] p-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              On Save
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#444]">
              The employee record and login account are created together. The action
              is written to the audit log.
            </p>
          </section>
        </aside>
      </form>
    </>
  );
}
