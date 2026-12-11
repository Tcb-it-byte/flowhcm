import { TopBar } from "@/components/hr-portal/TopBar";

export function PlaceholderView({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <>
      <TopBar />
      <header className="mb-4">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {title}
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">
          {description ??
            "Screen designs for this module will follow after the baseline HR screens are approved."}
        </p>
      </header>
      <section className="rounded-[4px] border border-card-border bg-card p-6">
        <p className="text-[12.5px] text-muted">
          This route is wired into the HR portal shell so navigation matches the
          approved information architecture.
        </p>
      </section>
    </>
  );
}
