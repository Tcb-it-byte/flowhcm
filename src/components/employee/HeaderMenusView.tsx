import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  NotificationsMenuPanel,
  ProfileMenuPanel,
} from "@/components/employee/TopBarMenus";

export function HeaderMenusView() {
  return (
    <>
      <TopBar page="Header Menus" />
      <PageHeading title="Header Menus" />

      <section className="rounded-[4px] bg-[#f0eee6] p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-center gap-5">
          <NotificationsMenuPanel />
          <ProfileMenuPanel />
        </div>
      </section>
    </>
  );
}
