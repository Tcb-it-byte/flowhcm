import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  loginHistoryRows,
  loginResultStyles,
} from "@/data/employee-account";

export function LoginHistoryView() {
  return (
    <>
      <TopBar page="Login History" />
      <PageHeading title="Login History" />

      <section className="rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Recent sign-ins
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Date and time</th>
                <th className="py-3 pr-3 font-semibold">Device / Browser</th>
                <th className="py-3 pr-3 font-semibold">Result</th>
                <th className="py-3 font-semibold">Session status</th>
              </tr>
            </thead>
            <tbody>
              {loginHistoryRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.dateTime}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.device}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${loginResultStyles[row.result]}`}
                    >
                      {row.result}
                    </span>
                  </td>
                  <td className="py-3 text-[13px] text-[#1a1a1a]">
                    {row.sessionStatus}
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
