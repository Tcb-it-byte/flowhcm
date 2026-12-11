import { Suspense } from "react";
import { MyProfileView } from "@/components/employee/profile/MyProfileView";

type EmployeeProfilePageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

async function ProfileContent({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  return <MyProfileView tab={params.tab} />;
}

function ProfileFallback() {
  return (
    <div className="space-y-2.5">
      <div className="h-8 w-48 animate-pulse rounded-[4px] bg-[#e7e5dc]" />
      <div className="h-20 animate-pulse rounded-[4px] border border-card-border bg-card" />
      <div className="h-8 w-80 animate-pulse rounded-full bg-[#e7e5dc]" />
      <div className="h-64 animate-pulse rounded-[4px] border border-card-border bg-card" />
    </div>
  );
}

export default function EmployeeProfilePage({
  searchParams,
}: EmployeeProfilePageProps) {
  return (
    <Suspense fallback={<ProfileFallback />}>
      <ProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
