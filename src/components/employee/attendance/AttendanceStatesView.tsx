import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  attendanceStateBadgeStyles,
  attendanceStatesNote,
  manualAttendanceStates,
  type ManualActionState,
} from "@/data/employee-attendance-states";

function StateActionButton({
  label,
  state,
}: {
  label: string;
  state: ManualActionState;
}) {
  if (state === "primary") {
    return (
      <button
        type="button"
        className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
      >
        {label}
      </button>
    );
  }

  if (state === "outline") {
    return (
      <button
        type="button"
        className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled
      className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[4px] border border-card-border bg-[#f3f3ee] px-3 text-[12px] font-semibold text-muted-light"
    >
      {label}
    </button>
  );
}

export function AttendanceStatesView() {
  return (
    <>
      <TopBar page="Attendance States" />
      <PageHeading title="Attendance States · Manual Employee" />

      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        {manualAttendanceStates.map((card) => {
          const primaryActions = card.actions.slice(0, 3);
          const endDay = card.actions[3];

          return (
            <section
              key={card.id}
              className="rounded-[4px] border border-card-border bg-card px-5 py-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11.5px] font-medium text-muted">
                    Attendance state
                  </p>
                  <h2 className="mt-1 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
                    {card.state}
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${attendanceStateBadgeStyles[card.badgeTone]}`}
                >
                  {card.badge}
                </span>
              </div>

              <p className="mt-3 text-[12.5px] text-muted">{card.detail}</p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-card-border pt-4">
                {primaryActions.map((action) => (
                  <StateActionButton
                    key={action.label}
                    label={action.label}
                    state={action.state}
                  />
                ))}
              </div>
              {endDay ? (
                <div className="mt-2">
                  <StateActionButton
                    label={endDay.label}
                    state={endDay.state}
                  />
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <p className="mt-3 pb-2 text-[12px] text-muted">{attendanceStatesNote}</p>
    </>
  );
}
