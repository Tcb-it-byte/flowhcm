import { notFound } from "next/navigation";
import { HrProfileView } from "@/components/hr/HrProfileView";
import { getHrById, hrRecords } from "@/data/hr";

export function generateStaticParams() {
  return hrRecords.map((hr) => ({ id: hr.id }));
}

export default async function HrProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hr = getHrById(id);

  if (!hr) {
    notFound();
  }

  return <HrProfileView hr={hr} />;
}
