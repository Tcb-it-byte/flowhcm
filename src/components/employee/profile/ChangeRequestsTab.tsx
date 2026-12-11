import {
  changeRequestStatusStyles,
  profileChangeRequests,
} from "@/data/employee-profile";

export function ChangeRequestsTab() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card">
      <div className="border-b border-card-border px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Change requests
        </h2>
      </div>

      <div className="overflow-x-auto px-5">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
              <th className="py-3 pr-3 font-semibold">Request</th>
              <th className="py-3 pr-3 font-semibold">Field</th>
              <th className="py-3 pr-3 font-semibold">Submitted</th>
              <th className="py-3 pr-3 font-semibold">Status</th>
              <th className="py-3 font-semibold">HR response</th>
            </tr>
          </thead>
          <tbody>
            {profileChangeRequests.map((row) => (
              <tr
                key={row.id}
                className="border-b border-card-border last:border-b-0"
              >
                <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                  {row.id}
                </td>
                <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.field}
                </td>
                <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.submitted}
                </td>
                <td className="py-3 pr-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${changeRequestStatusStyles[row.status]}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="py-3 text-[13px] text-[#1a1a1a]">
                  {row.hrResponse}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
