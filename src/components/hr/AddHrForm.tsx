"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useMemo, useState } from "react";
import { FormField } from "@/components/hr/FormField";
import { InviteLinkDialog } from "@/components/hr/InviteLinkDialog";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { OrgDepartment, OrgDesignation } from "@/lib/hr-types";
import { createHrAction, type HrActionState } from "@/server/actions/hr";

const initialState: HrActionState = { ok: false };

const selectClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent disabled:cursor-not-allowed disabled:bg-[#f7f7f7]";

export function AddHrForm({
  departments,
  designations,
}: {
  departments: OrgDepartment[];
  designations: OrgDesignation[];
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(createHrAction, initialState);
  const [departmentId, setDepartmentId] = useState("");
  const [designationId, setDesignationId] = useState("");
  const [dismissedUrl, setDismissedUrl] = useState<string | null>(null);

  const designationOptions = useMemo(
    () => designations.filter((item) => item.departmentId === departmentId),
    [designations, departmentId],
  );

  const inviteUrl = state.ok ? state.inviteUrl ?? null : null;
  const showInvite = Boolean(inviteUrl) && dismissedUrl !== inviteUrl;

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
              disabled={pending}
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Creating…" : "Create & Send Invitation"}
            </button>
          </>
        }
      />

      {state.error ? (
        <div className="mb-3 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] text-[#b42318]">
          {state.error}
        </div>
      ) : null}

      <form
        id="add-hr-form"
        action={formAction}
        onReset={(event) => event.preventDefault()}
        className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_280px]"
      >
        <fieldset disabled={pending} className="min-w-0 space-y-3">
          <section className="rounded-[4px] border border-card-border bg-card p-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
              Personal Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                name="firstName"
                label="First Name"
                placeholder="First name"
                required
                error={state.fieldErrors?.firstName}
              />
              <FormField
                name="lastName"
                label="Last Name"
                placeholder="Last name"
                required
                error={state.fieldErrors?.lastName}
              />
              <FormField
                name="email"
                type="email"
                label="Email"
                placeholder="name@company.com"
                required
                error={state.fieldErrors?.email}
              />
              <FormField
                name="phone"
                label="Phone"
                placeholder="+92 300 0000000"
                error={state.fieldErrors?.phone}
              />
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
                name="employeeNoPreview"
                label="HR Employee ID"
                defaultValue="Assigned on save"
                readOnly
              />
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                  Department
                </span>
                <select
                  name="departmentId"
                  required
                  value={departmentId}
                  onChange={(event) => {
                    setDepartmentId(event.target.value);
                    setDesignationId("");
                  }}
                  className={selectClass}
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
                {state.fieldErrors?.departmentId ? (
                  <span className="mt-1 block text-[12px] text-[#b42318]">
                    {state.fieldErrors.departmentId}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                  Designation
                </span>
                <select
                  name="designationId"
                  required
                  value={designationId}
                  onChange={(event) => setDesignationId(event.target.value)}
                  disabled={!departmentId}
                  className={selectClass}
                >
                  <option value="">Select designation</option>
                  {designationOptions.map((designation) => (
                    <option key={designation.id} value={designation.id}>
                      {designation.name}
                    </option>
                  ))}
                </select>
                {state.fieldErrors?.designationId ? (
                  <span className="mt-1 block text-[12px] text-[#b42318]">
                    {state.fieldErrors.designationId}
                  </span>
                ) : null}
              </label>
              <FormField
                name="joinDate"
                type="date"
                label="Joining Date"
                required
                error={state.fieldErrors?.joinDate}
              />
              <div className="sm:col-span-2">
                <FormField
                  name="employmentStatus"
                  label="Employment Status"
                  placeholder="Full-time"
                  defaultValue="Full-time"
                  required
                  error={state.fieldErrors?.employmentStatus}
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
                error={state.fieldErrors?.loginEmail}
              />
              <FormField name="role" label="Role" defaultValue="HR" readOnly />
            </div>

            <div className="mt-4 space-y-2.5">
              <label className="flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
                <input
                  type="checkbox"
                  name="activateOnCreate"
                  defaultChecked
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                Activate account on creation
              </label>
              <label className="flex items-center gap-2.5 text-[13px] text-[#1a1a1a]">
                <input
                  type="checkbox"
                  name="sendInvitation"
                  defaultChecked
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                Send invitation email
              </label>
            </div>
          </section>
        </fieldset>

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
              The invitation link lets them set a password. Copy it from the confirmation
              dialog. The HR portal is not open yet.
            </li>
            <li>Creation is written to the audit log with actor, timestamp, and payload.</li>
          </ul>
        </aside>
      </form>

      <InviteLinkDialog
        url={showInvite ? inviteUrl : null}
        onClose={() => {
          setDismissedUrl(inviteUrl);
          router.push("/super-admin/hr");
        }}
      />
    </>
  );
}
