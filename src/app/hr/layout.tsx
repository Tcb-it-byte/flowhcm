import { HrShell } from "@/components/hr-portal/HrShell";

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return <HrShell>{children}</HrShell>;
}
