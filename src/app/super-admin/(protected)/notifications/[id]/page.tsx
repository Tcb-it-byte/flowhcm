import { Suspense } from "react";
import { notFound } from "next/navigation";
import { NotificationDetailView } from "@/components/notifications/NotificationsView";
import {
  getNotificationDetail,
  notificationDetails,
} from "@/data/notifications";

export function generateStaticParams() {
  return notificationDetails.map((item) => ({ id: item.id }));
}

async function NotificationDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const detail = getNotificationDetail(id);

  if (!detail) {
    notFound();
  }

  return <NotificationDetailView detail={detail} />;
}

export default function NotificationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <NotificationDetailContent params={params} />
    </Suspense>
  );
}
