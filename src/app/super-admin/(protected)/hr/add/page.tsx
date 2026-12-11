import { Suspense } from "react";
import { AddHrForm } from "@/components/hr/AddHrForm";
import { HrFormSkeleton } from "@/components/hr/HrSkeletons";
import { InlineError } from "@/components/hr/InlineError";
import { rethrowControlFlow } from "@/lib/control-flow";
import { listDepartments, listDesignations } from "@/server/services/hr";

async function AddHrContent() {
  let departments: Awaited<ReturnType<typeof listDepartments>> | null = null;
  let designations: Awaited<ReturnType<typeof listDesignations>> | null = null;
  let failed = false;
  try {
    [departments, designations] = await Promise.all([
      listDepartments(),
      listDesignations(),
    ]);
  } catch (error) {
    rethrowControlFlow(error);
    failed = true;
  }

  if (failed || !departments || !designations) {
    return <InlineError message="Could not load the HR form." />;
  }

  return <AddHrForm departments={departments} designations={designations} />;
}

export default function AddHrPage() {
  return (
    <Suspense fallback={<HrFormSkeleton />}>
      <AddHrContent />
    </Suspense>
  );
}
