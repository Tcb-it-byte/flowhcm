import type { AnnouncementStatus } from "@/data/announcements";

export function AnnouncementStatusBadge({
  status,
}: {
  status: AnnouncementStatus;
}) {
  const styles: Record<AnnouncementStatus, string> = {
    Published: "bg-[#e8f5e9] text-[#2e7d32]",
    Draft: "bg-[#ececec] text-[#616161]",
    Scheduled: "bg-[#f3ecd0] text-[#7a6b1a]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
