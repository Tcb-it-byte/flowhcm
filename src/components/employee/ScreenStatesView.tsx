import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";

function LoadingStateCard() {
  return (
    <section className="flex min-h-[220px] flex-col rounded-[4px] border border-card-border bg-card px-5 py-5">
      <div className="h-4 w-28 animate-pulse rounded-[3px] bg-[#e7e5dc]" />
      <div className="mt-5 space-y-3">
        <div className="h-3.5 w-full animate-pulse rounded-[3px] bg-[#e7e5dc]" />
        <div className="h-3.5 w-full animate-pulse rounded-[3px] bg-[#e7e5dc]" />
        <div className="h-3.5 w-[92%] animate-pulse rounded-[3px] bg-[#e7e5dc]" />
        <div className="h-3.5 w-full animate-pulse rounded-[3px] bg-[#e7e5dc]" />
        <div className="h-3.5 w-[78%] animate-pulse rounded-[3px] bg-[#e7e5dc]" />
      </div>
    </section>
  );
}

function MessageStateCard({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action: { label: string; href?: string };
}) {
  return (
    <section className="flex min-h-[220px] flex-col items-center justify-center rounded-[4px] border border-card-border bg-card px-6 py-8 text-center">
      <h2 className="text-[16px] font-bold text-[#1a1a1a]">{title}</h2>
      <p className="mt-2 max-w-[280px] text-[12.5px] leading-relaxed text-muted">
        {body}
      </p>
      {action.href ? (
        <Link
          href={action.href}
          className="mt-5 inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          {action.label}
        </Link>
      ) : (
        <button
          type="button"
          className="mt-5 inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          {action.label}
        </button>
      )}
    </section>
  );
}

export function ScreenStatesView() {
  return (
    <>
      <TopBar page="Screen States" />
      <PageHeading title="Screen States" />

      <div className="grid grid-cols-1 gap-2.5 pb-2 lg:grid-cols-2">
        <LoadingStateCard />
        <MessageStateCard
          title="No documents yet"
          body="Documents shared with you will appear here."
          action={{
            label: "Upload document",
            href: "/employee/documents/upload",
          }}
        />
        <MessageStateCard
          title="Could not load attendance"
          body="Something went wrong. Check your connection and try again."
          action={{ label: "Retry" }}
        />
        <MessageStateCard
          title="Access denied"
          body="You do not have permission to open this page."
          action={{
            label: "Back to dashboard",
            href: "/employee/dashboard",
          }}
        />
      </div>
    </>
  );
}
