// Events happen in Athens, so every date and time shows in Eastern time, no
// matter where the reader or the build server is.
const timeZone = "America/New_York";

const parts = new Intl.DateTimeFormat("en-US", {
  timeZone,
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
});
const zoneName = new Intl.DateTimeFormat("en-US", {
  timeZone,
  timeZoneName: "short",
});
const monthName = new Intl.DateTimeFormat("en-US", {
  timeZone,
  month: "short",
});
const fullDate = new Intl.DateTimeFormat("en-US", {
  timeZone,
  dateStyle: "medium",
});

export type Month = { year: number; month: number };
export type Day = Month & { day: number };

/** The calendar day in Athens. January is month 1. */
export function easternDay(instant: Date): Day {
  const found = new Map(
    parts.formatToParts(instant).map(({ type, value }) => [type, value]),
  );
  return {
    year: Number(found.get("year")),
    month: Number(found.get("month")),
    day: Number(found.get("day")),
  };
}

/** A day for a time element's dateTime, such as 2027-01-23. */
export function isoDay({ year, month, day }: Day) {
  return [
    String(year).padStart(4, "0"),
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}

/** Jan */
export function formatMonthName(instant: Date) {
  return monthName.format(instant);
}

/** Jan 23, 2027 */
export function formatDate(instant: Date) {
  return fullDate.format(instant);
}

/** EST or EDT */
function zoneOf(instant: Date) {
  return zoneName
    .formatToParts(instant)
    .find(({ type }) => type === "timeZoneName")?.value;
}

/**
 * 2:00 PM to 3:30 PM ET. When the clocks change partway through, each end
 * names its own zone, as in 1:30 AM EDT to 1:30 AM EST.
 */
export function formatTimeRange(starts: Date, ends: Date) {
  // Some browsers put a narrow no-break space before PM and others a plain one.
  const time = (instant: Date) => clock.format(instant).replace(/\s/g, " ");
  const [from, to] = [zoneOf(starts), zoneOf(ends)];
  return from === to
    ? `${time(starts)} to ${time(ends)} ET`
    : `${time(starts)} ${from} to ${time(ends)} ${to}`;
}
