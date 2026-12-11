import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import { mobileNotifications } from "@/data/employee-mobile";

export function MobileNotificationsView() {
  return (
    <MobileChrome active="more">
      <section className="rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">Notifications</p>
        <ul className="mt-2">
          {mobileNotifications.map((item, index) => (
            <li
              key={item.id}
              className={`flex items-center justify-between gap-3 py-3.5 ${
                index < mobileNotifications.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <p className="text-[13px] font-semibold text-[#1a1a1a]">
                {item.title}
              </p>
              {item.isBadge ? (
                <span className="inline-flex shrink-0 items-center rounded-[3px] bg-[#f3ecd0] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#7a6b1a]">
                  {item.meta}
                </span>
              ) : (
                <span className="shrink-0 text-[12px] text-muted">{item.meta}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </MobileChrome>
  );
}
