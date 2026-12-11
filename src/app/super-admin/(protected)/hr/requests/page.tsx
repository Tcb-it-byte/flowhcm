import { Suspense } from "react";
import { HrAccountRequestsView } from "@/components/hr/HrAccountRequestsView";
import { HrRequestsSkeleton } from "@/components/hr/HrSkeletons";
import { InlineError } from "@/components/hr/InlineError";
import { rethrowControlFlow } from "@/lib/control-flow";
import { listHrAccountRequests } from "@/server/services/hr";

async function HrRequestsContent() {
  let data: Awaited<ReturnType<typeof listHrAccountRequests>> | null = null;
  let failed = false;
  try {
    data = await listHrAccountRequests();
  } catch (error) {
    rethrowControlFlow(error);
    failed = true;
  }

  if (failed || !data) {
    return <InlineError message="Could not load HR account requests." />;
  }

  return <HrAccountRequestsView data={data} />;
}

export default function HrAccountRequestsPage() {
  return (
    <Suspense fallback={<HrRequestsSkeleton />}>
      <HrRequestsContent />
    </Suspense>
  );
}
