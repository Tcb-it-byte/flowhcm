import { Suspense } from "react";
import { SupportTicketDetailView } from "@/components/employee/support/SupportTicketDetailView";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function TicketContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SupportTicketDetailView ticketId={id} />;
}

function TicketFallback() {
  return (
    <div className="space-y-2.5">
      <div className="h-8 w-48 animate-pulse rounded-[4px] bg-[#e7e5dc]" />
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <div className="h-96 animate-pulse rounded-[4px] border border-card-border bg-card" />
        <div className="h-64 animate-pulse rounded-[4px] border border-card-border bg-card" />
      </div>
    </div>
  );
}

export default function EmployeeSupportTicketPage({ params }: PageProps) {
  return (
    <Suspense fallback={<TicketFallback />}>
      <TicketContent params={params} />
    </Suspense>
  );
}
