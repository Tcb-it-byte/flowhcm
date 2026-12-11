"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/hr-portal/StatusBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrDirectoryEmployees,
  hrDirectoryFilters,
  hrDirectoryTotalCount,
} from "@/data/hr-portal";

function FilterField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  placeholder?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
      </span>
      {options ? (
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none focus:border-accent"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
        />
      )}
    </label>
  );
}

export function EmployeeDirectoryView() {
  const searchParams = useSearchParams();
  const initialDepartment = searchParams.get("department") ?? "All";
  const initialDesignation = searchParams.get("designation") ?? "All";

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [department, setDepartment] = useState(
    hrDirectoryFilters.departments.includes(
      initialDepartment as (typeof hrDirectoryFilters.departments)[number],
    )
      ? initialDepartment
      : "All",
  );
  const [designation, setDesignation] = useState(
    hrDirectoryFilters.designations.includes(
      initialDesignation as (typeof hrDirectoryFilters.designations)[number],
    )
      ? initialDesignation
      : "All",
  );
  const [employmentType, setEmploymentType] = useState("All");
  const [joiningDate, setJoiningDate] = useState("Any");
  const [method, setMethod] = useState("All");
  const [manager, setManager] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return hrDirectoryEmployees.filter((employee) => {
      const matchesSearch =
        !q ||
        employee.id.toLowerCase().includes(q) ||
        employee.name.toLowerCase().includes(q);
      const matchesStatus = status === "All" || employee.status === status;
      const matchesDepartment =
        department === "All" || employee.department === department;
      const matchesDesignation =
        designation === "All" || employee.designation === designation;
      const matchesType =
        employmentType === "All" || employee.type === employmentType;
      const matchesMethod = method === "All" || employee.method === method;
      void joiningDate;
      void manager;
      return (
        matchesSearch &&
        matchesStatus &&
        matchesDepartment &&
        matchesDesignation &&
        matchesType &&
        matchesMethod
      );
    });
  }, [
    search,
    status,
    department,
    designation,
    employmentType,
    joiningDate,
    method,
    manager,
  ]);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Employee Directory
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Export directory
          </button>
          <Link
            href="/hr/employees/add"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Add employee
          </Link>
        </div>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <FilterField
            label="Search"
            value={search}
            onChange={setSearch}
            placeholder="Name or ID"
          />
          <FilterField
            label="Status"
            value={status}
            onChange={setStatus}
            options={hrDirectoryFilters.statuses}
          />
          <FilterField
            label="Department"
            value={department}
            onChange={setDepartment}
            options={hrDirectoryFilters.departments}
          />
          <FilterField
            label="Designation"
            value={designation}
            onChange={setDesignation}
            options={hrDirectoryFilters.designations}
          />
          <FilterField
            label="Employment type"
            value={employmentType}
            onChange={setEmploymentType}
            options={hrDirectoryFilters.employmentTypes}
          />
          <FilterField
            label="Joining date"
            value={joiningDate}
            onChange={setJoiningDate}
            options={hrDirectoryFilters.joiningDates}
          />
          <FilterField
            label="Attendance method"
            value={method}
            onChange={setMethod}
            options={hrDirectoryFilters.attendanceMethods}
          />
          <FilterField
            label="Reporting manager"
            value={manager}
            onChange={setManager}
            options={hrDirectoryFilters.managers}
          />
        </div>
      </section>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Employees (
            {filtered.length === hrDirectoryEmployees.length
              ? hrDirectoryTotalCount
              : filtered.length}
            )
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "ID",
                  "Employee",
                  "Designation",
                  "Department",
                  "Joined",
                  "Type",
                  "Method",
                  "Status",
                  "Actions",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.id}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar text-[10.5px] font-bold text-white">
                        {employee.initials}
                      </span>
                      <span className="text-[13px] font-semibold text-[#1a1a1a]">
                        {employee.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.designation}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.department}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.joined}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.type}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {employee.method}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={employee.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col items-start gap-1">
                      <Link
                        href={`/hr/employees/${employee.id}`}
                        className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                      >
                        More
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
