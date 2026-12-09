"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { EmployeeFilters } from "@/components/employees/EmployeeFilters";
import { EmployeeStatCard } from "@/components/employees/EmployeeStatCard";
import { EmployeeTable } from "@/components/employees/EmployeeTable";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  employeeDepartments,
  employeeDesignations,
  employeeDirectoryStats,
  employeeRecords,
} from "@/data/employees";

export default function EmployeeDirectoryPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [designation, setDesignation] = useState("All");
  const [status, setStatus] = useState("All");
  const [employmentType, setEmploymentType] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employeeRecords.filter((employee) => {
      const matchesSearch =
        !q ||
        employee.id.toLowerCase().includes(q) ||
        employee.email.toLowerCase().includes(q) ||
        employee.name.toLowerCase().includes(q);
      const matchesDepartment =
        department === "All" || employee.department === department;
      const matchesDesignation =
        designation === "All" || employee.designation === designation;
      const matchesStatus = status === "All" || employee.status === status;
      const matchesType =
        employmentType === "All" || employee.type === employmentType;
      return (
        matchesSearch &&
        matchesDepartment &&
        matchesDesignation &&
        matchesStatus &&
        matchesType
      );
    });
  }, [search, department, designation, status, employmentType]);

  return (
    <>
      <PageHeader
        title="Employee Directory"
        subtitle="Organization-wide employee records"
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Export list
            </button>
            <Link
              href="/super-admin/employees/add"
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              Add Employee
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <EmployeeStatCard label="Total" value={employeeDirectoryStats.total} />
        <EmployeeStatCard label="Active" value={employeeDirectoryStats.active} />
        <EmployeeStatCard
          label="Inactive"
          value={employeeDirectoryStats.inactive}
        />
      </div>

      <div className="mt-2.5">
        <EmployeeFilters
          search={search}
          department={department}
          designation={designation}
          status={status}
          employmentType={employmentType}
          departments={employeeDepartments}
          designations={employeeDesignations}
          onSearchChange={setSearch}
          onDepartmentChange={setDepartment}
          onDesignationChange={setDesignation}
          onStatusChange={setStatus}
          onEmploymentTypeChange={setEmploymentType}
        />
      </div>

      <div className="mt-2.5">
        <EmployeeTable records={filtered} />
      </div>

      <p className="mt-3 text-[12px] text-muted-light">
        Sample records. Salary details open only for users with the separate salary
        permission.
      </p>
    </>
  );
}
