const TIME_ZONE = "America/Chicago";

export function formatJoinedLabel(value: Date | null | undefined): string {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

export function formatJoinedInput(value: Date | null | undefined): string {
  if (!value) return "";
  return value.toISOString().slice(0, 10);
}

export function formatActivityDate(value: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).formatToParts(value);
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  return `${month} ${day}`;
}

export function formatLastLogin(
  value: Date | null | undefined,
  now = new Date(),
): string {
  if (!value) return "Never";
  const dayKey = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(value);
  if (dayKey.format(value) === dayKey.format(now)) return `Today, ${time}`;
  return formatJoinedLabel(value);
}

export function formatRequestedOn(value: Date): string {
  return formatJoinedLabel(value);
}
