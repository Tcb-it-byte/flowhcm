"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/hr/FormField";
import { PageHeader } from "@/components/super-admin/PageHeader";

export default function AddHrPage() {
  const router = useRouter();
  const [activateOnCreate, setActivateOnCreate] = useState(true);
  const [sendInvitation, setSendInvitation] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/super-admin/hr");
  }

  return (
    <>
      <PageHeader
        title="Add HR"
        subtitle={
          <span>
            <Link href="/super-admin/hr" className="hover:text-[#1a1a1a]">
              HR Management
            </Link>
            {" / Add HR"}
          </span>
        }
        actions={
          <>
            <Link
              href="/super-admin/hr"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Cancel
            </Link>
            <button
              type="submit"
              form="add-hr-form"
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Create &amp; Send Invitation
            </button>
          </>
        }
      />

      <form
        id="add-hr-form"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_280px]"
      >
        <div className="space-y-3">
          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Personal Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField name="firstName" label="First Name" placeholder="First name" required />
              <FormField name="lastName" label="Last Name" placeholder="Last name" required />
              <FormField
                name="email"
                type="email"
                label="Email"
                placeholder="name@company.com"
                required
              />
              <FormField name="phone" label="Phone" placeholder="+92 300 0000000" />
            </div>
            <div className="mt-3">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                Profile Picture
              </span>
              <div className="flex h-[88px] items-center justify-center rounded-[4px] border border-dashed border-card-border bg-[#fafaf7] px-4 text-center text-[12.5px] text-muted">
                Upload a square image (optional). PNG or JPG up to 2MB.
              </div>
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Employment Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                name="hrEmployeeId"
                label="HR Employee ID"
                placeholder="HR-004"
                required
              />
              <FormField
                name="department"
                label="Department"
                placeholder="Human Resources"
                required
              />
              <FormField
                name="designation"
                label="Designation"
                placeholder="HR Manager"
                required
              />
              <FormField name="joiningDate" type="date" label="Joining Date" required />
              <div className="sm:col-span-2">
                <FormField
                  name="employmentStatus"
                  label="Employment Status"
                  placeholder="Full-time"
                  defaultValue="Full-time"
                  required
                />
              </div>
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Account Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                name="loginEmail"
                type="email"
                label="Login Email"
                placeholder="name@company.com"
                required
              />
              <FormField name="role" label="Role" defaultValue="HR" readOnly />
            </div>

            <div className="mt-4 space-y-2.5">
              <label className="flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
                <input
                  type="checkbox"
                  checked={activateOnCreate}
                  onChange={(e) => setActivateOnCreate(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                Activate account on creation
              </label>
              <label className="flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
                <input
                  type="checkbox"
                  checked={sendInvitation}
                  onChange={(e) => setSendInvitation(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                Send invitation email
              </label>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-[4px] border border-card-border bg-[#f0efe8] p-4 xl:sticky xl:top-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
            What Happens On Save
          </h2>
          <ul className="mt-3 space-y-3 text-[12.5px] leading-relaxed text-[#444]">
            <li>
              An HR employee record and a login account are created together in one action.
            </li>
            <li>
              If either step fails, the whole transaction is rolled back so you never get a
              partial HR account.
            </li>
            <li>
              The invitation email includes a secure link to set a password and access the HR
              portal.
            </li>
            <li>Creation is written to the audit log with actor, timestamp, and payload.</li>
          </ul>
        </aside>
      </form>
    </>
  );
}
