import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  activeSessions,
  sessionBadgeStyles,
} from "@/data/employee-account";

export function ActiveSessionsView() {
  return (
    <>
      <TopBar page="Active Sessions" />
      <PageHeading
        title="Active Sessions"
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Sign out other sessions
          </button>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Where you are signed in
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Device / Browser</th>
                <th className="py-3 pr-3 font-semibold">Login time</th>
                <th className="py-3 pr-3 font-semibold">Last activity</th>
                <th className="py-3 pr-3 font-semibold">Session</th>
                <th className="py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {activeSessions.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.device}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.loginTime}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.lastActivity}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${sessionBadgeStyles[row.badge]}`}
                    >
                      {row.badge}
                    </span>
                  </td>
                  <td className="py-3">
                    {row.canSignOut ? (
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        Sign out
                      </button>
                    ) : (
                      <span className="text-[12.5px] text-muted-light">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
