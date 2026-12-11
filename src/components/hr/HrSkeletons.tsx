function Pulse({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-[4px] bg-[#e7e5dc] ${className}`} />;
}

export function HrListSkeleton() {
  return (
    <div>
      <Pulse className="h-8 w-56" />
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <Pulse className="h-[92px]" />
        <Pulse className="h-[92px]" />
        <Pulse className="h-[92px]" />
      </div>
      <Pulse className="mt-2.5 h-[88px]" />
      <Pulse className="mt-2.5 h-64" />
    </div>
  );
}

export function HrFormSkeleton() {
  return (
    <div>
      <Pulse className="h-8 w-40" />
      <Pulse className="mt-4 h-80" />
    </div>
  );
}

export function HrProfileSkeleton() {
  return (
    <div>
      <Pulse className="h-8 w-64" />
      <Pulse className="mt-4 h-24" />
      <Pulse className="mt-3 h-10" />
      <Pulse className="mt-3 h-48" />
    </div>
  );
}

export function HrRequestsSkeleton() {
  return (
    <div>
      <Pulse className="h-8 w-64" />
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <Pulse className="h-[92px]" />
        <Pulse className="h-[92px]" />
        <Pulse className="h-[92px]" />
      </div>
      <Pulse className="mt-2.5 h-72" />
    </div>
  );
}
