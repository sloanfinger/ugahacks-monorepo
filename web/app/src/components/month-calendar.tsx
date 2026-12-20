import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useId, useRef } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { cn } from "~/lib/cn";
import { easternDay, type Month } from "~/lib/event-time";
import type { PartnerEvent } from "~/lib/partner-event";

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// These dates stand for calendar squares, not moments, so they stay in UTC.
const monthTitle = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "long",
  year: "numeric",
});

/** Seven squares per week. Null squares fall outside the month. */
function weeksOf({ year, month }: Month) {
  const blanks = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((blanks + length) / 7) }, (_, week) =>
    weekdays.map((_, weekday) => {
      const day = week * 7 + weekday - blanks + 1;
      return day >= 1 && day <= length ? day : null;
    }),
  );
}

function step({ year, month }: Month, months: number): Month {
  const next = new Date(Date.UTC(year, month - 1 + months, 1));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 };
}

const square =
  "flex h-12.5 w-full items-center justify-center text-sm md:h-15.5";

/**
 * One month of events. Days with events are buttons that pick or clear `day`.
 * The page filters its event list by `month` and `day`.
 */
export function MonthCalendar({
  month,
  onMonthChange,
  day: selected,
  onDayChange,
  events,
}: {
  month: Month;
  /** Also clear `day` here, since it belongs to the old month. */
  onMonthChange: (month: Month) => void;
  day: number | undefined;
  onDayChange: (day: number | undefined) => void;
  events: readonly Pick<PartnerEvent, "starts" | "credit">[];
}) {
  const titleId = useId();
  const table = useRef<HTMLTableElement>(null);
  const previous = useRef<HTMLButtonElement>(null);
  const title = monthTitle.format(
    new Date(Date.UTC(month.year, month.month - 1, 1)),
  );
  const days = new Map<number, { count: number; credit: boolean }>();
  for (const event of events) {
    const on = easternDay(event.starts);
    if (on.year !== month.year || on.month !== month.month) continue;
    const before = days.get(on.day);
    days.set(on.day, {
      count: (before?.count ?? 0) + 1,
      credit: (before?.credit ?? false) || event.credit !== null,
    });
  }
  return (
    <Card size="sm">
      <CardContent>
        <div className="flex items-center justify-between gap-3">
          <Button
            ref={previous}
            variant="ghost"
            size="icon"
            aria-label="Previous month"
            onClick={() => onMonthChange(step(month, -1))}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <h3 id={titleId} aria-live="polite" className="font-semibold">
            {title}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next month"
            onClick={() => onMonthChange(step(month, 1))}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
      </CardContent>
      <CardContent>
        <table
          ref={table}
          aria-labelledby={titleId}
          className="w-full table-fixed border-separate border-spacing-0.5 md:border-spacing-1"
        >
          <thead>
            <tr>
              {weekdays.map((name) => (
                <th
                  key={name}
                  scope="col"
                  className="pb-2 text-center text-sm font-normal text-muted-foreground"
                >
                  <span aria-hidden="true">{name.slice(0, 2)}</span>
                  <span className="sr-only">{name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeksOf(month).map((week, index) => (
              <tr key={index}>
                {week.map((day, weekday) => {
                  const marked = day === null ? undefined : days.get(day);
                  return (
                    <td key={weekday} className="p-0">
                      {day !== null && marked ? (
                        <button
                          type="button"
                          aria-pressed={day === selected}
                          onClick={() =>
                            onDayChange(day === selected ? undefined : day)
                          }
                          className={cn(
                            square,
                            "flex-col gap-1 rounded-sm border border-input bg-muted font-semibold hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground md:flex-row md:gap-1.5",
                          )}
                        >
                          <span className="sr-only">{title}, day </span>
                          {day}
                          <span
                            aria-hidden="true"
                            className={cn(
                              "rounded-full px-1.5 text-xs",
                              marked.credit
                                ? "bg-success-foreground text-success"
                                : "bg-foreground text-background",
                            )}
                          >
                            {marked.credit ? "EL" : marked.count}
                          </span>
                          <span className="sr-only">
                            , {marked.count}{" "}
                            {marked.count === 1 ? "event" : "events"}
                            {marked.credit && ", EL credit"}
                          </span>
                        </button>
                      ) : (
                        <span className={cn(square, "text-muted-foreground")}>
                          {day}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
      <CardContent>
        <div className="flex min-h-6 items-center text-sm text-muted-foreground">
          {selected === undefined ? (
            <p>
              Select a date to see its events. Dates marked EL offer credit.
            </p>
          ) : (
            <Button
              variant="link"
              size="inline"
              onClick={() => {
                // This button goes away, so focus returns to the day. A filter
                // may have removed that day's events, and its button with them.
                const pressed = table.current?.querySelector<HTMLButtonElement>(
                  "[aria-pressed=true]",
                );
                (pressed ?? previous.current)?.focus();
                onDayChange(undefined);
              }}
            >
              Show all events in {title}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
