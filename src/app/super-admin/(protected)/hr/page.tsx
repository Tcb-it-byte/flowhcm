import { Suspense } from "react";
import { HrListSkeleton } from "@/components/hr/HrSkeletons";
import { HrManagementView } from "@/components/hr/HrManagementView";
import { InlineError } from "@/components/hr/InlineError";
import { rethrowControlFlow } from "@/lib/control-flow";
import { listDepartments, listHr } from "@/server/services/hr";

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function HrListContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = one(params.q);
  const department = one(params.department) || "All";
  const status = one(params.status) || "All";
  const page = Math.max(1, Number.parseInt(one(params.page), 10) || 1);

  let list: Awaited<ReturnType<typeof listHr>> | null = null;
  let departments: Awaited<ReturnType<typeof listDepartments>> | null = null;
  let failed = false;
  try {
    [list, departments] = await Promise.all([
      listHr({
        q,
        departmentId: department === "All" ? undefined : department,
        status,
        page,
      }),
      listDepartments(),
    ]);
  } catch (error) {
    rethrowControlFlow(error);
    failed = true;
  }

  if (failed || !list || !departments) {
    return <InlineError message="Could not load HR accounts." />;
  }

  return (
    <HrManagementView
      list={list}
      departments={departments}
      query={{ q, department, status, page }}
    />
  );
}

export default function HrManagementPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<HrListSkeleton />}>
      <HrListContent searchParams={searchParams} />
    </Suspense>
  );
}
