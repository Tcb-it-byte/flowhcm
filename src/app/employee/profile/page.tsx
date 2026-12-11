import { MyProfileView } from "@/components/employee/profile/MyProfileView";

type EmployeeProfilePageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function EmployeeProfilePage({
  searchParams,
}: EmployeeProfilePageProps) {
  const params = await searchParams;
  return <MyProfileView tab={params.tab} />;
}
