import { BankTab } from "@/components/employee/profile/BankTab";
import { ChangeRequestsTab } from "@/components/employee/profile/ChangeRequestsTab";
import { EmploymentTab } from "@/components/employee/profile/EmploymentTab";
import { PersonalTab } from "@/components/employee/profile/PersonalTab";
import { ProfileShell } from "@/components/employee/profile/ProfileShell";
import {
  resolveProfileTab,
  type ProfileTabId,
} from "@/data/employee-profile";

type MyProfileViewProps = {
  tab?: string | string[];
};

export function MyProfileView({ tab }: MyProfileViewProps) {
  const activeTab: ProfileTabId = resolveProfileTab(tab);

  return (
    <ProfileShell activeTab={activeTab}>
      {activeTab === "personal" ? <PersonalTab /> : null}
      {activeTab === "employment" ? <EmploymentTab /> : null}
      {activeTab === "bank" ? <BankTab /> : null}
      {activeTab === "changes" ? <ChangeRequestsTab /> : null}
    </ProfileShell>
  );
}
