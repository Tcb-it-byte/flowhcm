"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { HrFilters } from "@/components/hr/HrFilters";
import { HrStatCard } from "@/components/hr/HrStatCard";
import { HrTable } from "@/components/hr/HrTable";
import { PageHeader } from "@/components/super-admin/PageHeader";
import { hrRecords } from "@/data/hr";

export default function HrManagementPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return hrRecords.filter((hr) => {
      const matchesSearch =
        !q ||
        hr.id.toLowerCase().includes(q) ||
        hr.email.toLowerCase().includes(q) ||
        `${hr.firstName} ${hr.lastName}`.toLowerCase().includes(q);
      const matchesDepartment = department === "All" || hr.department === department;
      const matchesStatus = status === "All" || hr.status === status;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [search, department, status]);

  const total = hrRecords.length;
  const active = hrRecords.filter((hr) => hr.status === "Active").length;
  const inactive = total - active;

  return (
    <>
      <PageHeader
        title="HR Management"
        subtitle="Control who can access the HR portal"
        actions={
          <Link
            href="/super-admin/hr/add"
            className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            Add HR
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <HrStatCard label="Total HR" value={String(total).padStart(2, "0")} />
        <HrStatCard label="Active" value={String(active).padStart(2, "0")} />
        <HrStatCard label="Inactive" value={String(inactive).padStart(2, "0")} />
      </div>

      <div className="mt-2.5">
        <HrFilters
          search={search}
          department={department}
          status={status}
          onSearchChange={setSearch}
          onDepartmentChange={setDepartment}
          onStatusChange={setStatus}
        />
      </div>

      <div className="mt-2.5">
        <HrTable records={filtered} />
      </div>

      <p className="mt-3 text-[12px] text-muted-light">
        Sample records for layout illustration.
      </p>
    </>
  );
}
