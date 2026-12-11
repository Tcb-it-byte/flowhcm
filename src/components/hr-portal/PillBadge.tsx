const tones = {
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  warning: "bg-[#fff4d6] text-[#8a6a00]",
  danger: "bg-[#f3e8e6] text-[#9a3412]",
  neutral: "bg-[#ececec] text-[#616161]",
  info: "bg-[#eef3ff] text-[#3b5bdb]",
} as const;

export type PillTone = keyof typeof tones;

export function PillBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: PillTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
