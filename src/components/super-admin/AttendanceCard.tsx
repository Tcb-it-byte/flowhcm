const liveActivity = [
  { name: "John Smith", action: "Check-in", time: "08:55" },
  { name: "Sarah Khan", action: "Break", time: "12:30" },
  { name: "Ahmed Ali", action: "Check-out", time: "17:05" },
];

const legend = [
  { label: "Present", color: "#b5a31e" },
  { label: "Absent", color: "#3a3a3a" },
  { label: "Leave", color: "#d5d5ce" },
];

function DonutChart() {
  const radius = 52;
  const stroke = 13;
  const circumference = 2 * Math.PI * radius;
  const present = (38 / 48) * circumference;
  const absent = (6 / 48) * circumference;
  const leave = (4 / 48) * circumference;
  const gap = 1.2;

  return (
    <div className="relative h-[128px] w-[128px] shrink-0">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#b5a31e"
          strokeWidth={stroke}
          strokeDasharray={`${present - gap} ${circumference - present + gap}`}
          strokeDashoffset={0}
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#3a3a3a"
          strokeWidth={stroke}
          strokeDasharray={`${absent - gap} ${circumference - absent + gap}`}
          strokeDashoffset={-present}
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#d5d5ce"
          strokeWidth={stroke}
          strokeDasharray={`${leave - gap} ${circumference - leave + gap}`}
          strokeDashoffset={-(present + absent)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[20px] font-bold leading-none text-[#1a1a1a]">79.2%</span>
        <span className="mt-1 text-[10.5px] text-muted">Present</span>
      </div>
    </div>
  );
}

export function AttendanceCard() {
  return (
    <section className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Today&apos;s Attendance</h2>

      <div className="mt-3.5 flex items-start gap-4">
        <DonutChart />
        <ul className="flex flex-col gap-2 pt-3">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-[12px] text-muted">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 border-t border-card-border pt-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
          Live Activity
        </p>
        <ul className="mt-2.5 space-y-2">
          {liveActivity.map((row) => (
            <li
              key={`${row.name}-${row.time}`}
              className="flex items-center justify-between gap-3 text-[12.5px]"
            >
              <span className="font-medium text-[#1a1a1a]">{row.name}</span>
              <span className="text-muted">
                {row.action}, {row.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
