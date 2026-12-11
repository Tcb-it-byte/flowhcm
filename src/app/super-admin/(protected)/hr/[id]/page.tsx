import { Suspense } from "react";
import { notFound } from "next/navigation";
import { HrProfileView } from "@/components/hr/HrProfileView";
import { HrProfileSkeleton } from "@/components/hr/HrSkeletons";
import { InlineError } from "@/components/hr/InlineError";
import { rethrowControlFlow } from "@/lib/control-flow";
import {
  getHr,
  listDepartments,
  listDesignations,
  listHrActivity,
} from "@/server/services/hr";

async function HrProfileContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let hr: Awaited<ReturnType<typeof getHr>> = null;
  let activity: Awaited<ReturnType<typeof listHrActivity>> | null = null;
  let departments: Awaited<ReturnType<typeof listDepartments>> | null = null;
  let designations: Awaited<ReturnType<typeof listDesignations>> | null = null;
  let failed = false;
  try {
    hr = await getHr(id);
    if (hr) {
      [activity, departments, designations] = await Promise.all([
        listHrActivity(id),
        listDepartments(),
        listDesignations(),
      ]);
    }
  } catch (error) {
    rethrowControlFlow(error);
    failed = true;
  }

  if (!failed && !hr) notFound();
  if (failed || !hr || !activity || !departments || !designations) {
    return <InlineError message="Could not load this HR account." />;
  }

  return (
    <HrProfileView
      hr={hr}
      activity={activity}
      departments={departments}
      designations={designations}
    />
  );
}

export default function HrProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<HrProfileSkeleton />}>
      <HrProfileContent params={params} />
    </Suspense>
  );
}
