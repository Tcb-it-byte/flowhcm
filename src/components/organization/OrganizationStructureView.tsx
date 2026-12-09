"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  organizationChartChildren,
  organizationDepartments,
  organizationDesignations,
  organizationHead,
} from "@/data/organization";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

const sectionTitleClass =
  "text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]";

function DepartmentsCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Departments</h2>
      <ul className="mt-1">
        {organizationDepartments.map((department, index) => {
          const last = index === organizationDepartments.length - 1;
          return (
            <li
              key={department}
              className={`flex items-center justify-between gap-3 py-[11px] ${
                last ? "" : "border-b border-card-border"
              }`}
            >
              <span className="text-[13px] font-medium text-[#1a1a1a]">
                {department}
              </span>
              <button
                type="button"
                className="text-[12.5px] font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                Edit
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function DesignationsCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Designations</h2>
      <div className="mt-1 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              <th className="py-[11px] pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                Department
              </th>
              <th className="py-[11px] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                Designation
              </th>
            </tr>
          </thead>
          <tbody>
            {organizationDesignations.map((row) => (
              <tr
                key={`${row.department}-${row.designation}`}
                className="border-b border-card-border last:border-b-0"
              >
                <td className="py-[11px] pr-4 text-[13px] text-[#1a1a1a]">
                  {row.department}
                </td>
                <td className="py-[11px] text-[13px] font-medium text-[#1a1a1a]">
                  {row.designation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function OrganizationChartCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-5">
      <h2 className={sectionTitleClass}>Organization Chart</h2>

      <div className="mt-8 flex flex-col items-center">
        <div className="min-w-[168px] rounded-[4px] bg-[#222222] px-5 py-3 text-center">
          <p className="text-[13px] font-semibold text-accent">
            {organizationHead.title}
          </p>
          <p className="mt-0.5 text-[11.5px] text-white/70">
            {organizationHead.subtitle}
          </p>
        </div>

        <div className="h-5 w-px bg-accent" aria-hidden />

        <div className="relative w-full max-w-[820px]">
          <div
            className="absolute left-[12.5%] right-[12.5%] top-0 h-px bg-accent"
            aria-hidden
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {organizationChartChildren.map((node) => (
              <div key={node.title} className="flex flex-col items-center">
                <div className="h-5 w-px bg-accent" aria-hidden />
                <div className="w-full rounded-[4px] border border-accent bg-card px-3 py-2.5 text-center">
                  <p className="text-[13px] font-semibold text-[#1a1a1a]">
                    {node.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-muted">{node.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-7 text-center text-[12px] text-muted">
          Reporting changes never rewrite historical employment records.
        </p>
      </div>
    </section>
  );
}

function CreateForms({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="grid grid-cols-1 gap-3 pb-2 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Department</h2>
        <div className="mt-4 space-y-3.5">
          <label className="block">
            <span className={labelClass}>Department Name</span>
            <input type="text" className={fieldClass} />
          </label>
          <label className="block">
            <span className={labelClass}>Department Head</span>
            <select defaultValue="Select" className={fieldClass}>
              <option value="Select">Select</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select defaultValue="Active" className={fieldClass}>
              <option value="Active">Active</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Save Department
          </button>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          View employees or deactivate an unused department from its row.
        </p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Designation</h2>
        <div className="mt-4 space-y-3.5">
          <label className="block">
            <span className={labelClass}>Designation Name</span>
            <input type="text" className={fieldClass} />
          </label>
          <label className="block">
            <span className={labelClass}>Department</span>
            <select defaultValue="Select" className={fieldClass}>
              <option value="Select">Select</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Save Designation
          </button>
        </div>
      </section>
    </div>
  );
}

export function OrganizationStructureView() {
  const [creating, setCreating] = useState(false);

  return (
    <>
      <PageHeader
        title={
          creating
            ? "Create Department and Designation"
            : "Organization Structure"
        }
        subtitle={
          creating ? (
            <span>
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="hover:text-[#1a1a1a]"
              >
                Organization Structure
              </button>
              {" / Forms"}
            </span>
          ) : (
            "Departments, designations and reporting"
          )
        }
        actions={
          creating ? null : (
            <button
              type="button"
              onClick={() => setCreating(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              Add Department
            </button>
          )
        }
      />

      {creating ? (
        <CreateForms onCancel={() => setCreating(false)} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <DepartmentsCard />
            <DesignationsCard />
          </div>

          <div className="mt-3 pb-2">
            <OrganizationChartCard />
          </div>
        </>
      )}
    </>
  );
}
