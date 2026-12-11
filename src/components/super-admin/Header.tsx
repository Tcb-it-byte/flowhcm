import { Bell, Plus } from "lucide-react";
import { ProfileMenu } from "@/components/super-admin/ProfileMenu";
import { getSession } from "@/lib/auth/session";

type HeaderProps = {
  title?: string;
  subtitle?: string;
};

function initialsFrom(name: string | null | undefined, email: string) {
  const source = (name?.trim() || email).trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase() || "SA";
}

export async function Header({
  title,
  subtitle = "Organization Control Center",
}: HeaderProps) {
  const session = await getSession();
  const name = session?.user.name?.trim() || "Super Admin";
  const email = session?.user.email ?? "";
  const resolvedTitle = title ?? `Good Morning, ${name}`;

  return (
    <header className="mb-1 flex items-start justify-between gap-4 pb-4">
      <div>
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {resolvedTitle}
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">{subtitle}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          Quick Action
        </button>

        <ProfileMenu
          name={name}
          email={email}
          initials={initialsFrom(name, email)}
        />
      </div>
    </header>
  );
}
