import { afterEach, describe, expect, it, vi } from "vitest";
import {
  easternDay,
  formatDate,
  formatMonthName,
  formatTimeRange,
  isoDay,
} from "~/lib/event-time";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe.each(["UTC", "America/New_York", "Asia/Tokyo", "Pacific/Honolulu"])(
  "event times read in %s",
  (zone) => {
    it("keeps the Eastern day and time", () => {
      vi.stubEnv("TZ", zone);
      // A late event is already the next day in UTC.
      const starts = new Date("2027-01-31T23:30:00-05:00");
      const ends = new Date("2027-02-01T00:45:00-05:00");
      expect(easternDay(starts)).toEqual({ year: 2027, month: 1, day: 31 });
      expect(isoDay(easternDay(starts))).toBe("2027-01-31");
      expect(formatMonthName(starts)).toBe("Jan");
      expect(formatDate(starts)).toBe("Jan 31, 2027");
      expect(formatTimeRange(starts, ends)).toBe("11:30 PM to 12:45 AM ET");
    });
  },
);

it("names both zones when the clocks change during an event", () => {
  expect(
    formatTimeRange(
      new Date("2027-03-14T06:30:00Z"),
      new Date("2027-03-14T07:30:00Z"),
    ),
  ).toBe("1:30 AM EST to 3:30 AM EDT");
  expect(
    formatTimeRange(
      new Date("2027-11-07T05:45:00Z"),
      new Date("2027-11-07T06:15:00Z"),
    ),
  ).toBe("1:45 AM EDT to 1:15 AM EST");
});
