import { type ComponentProps, useState } from "react";
import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";
import { sampleEvents } from "~/design/sample-events";

import { MonthCalendar } from "./month-calendar";

/** Holds the month and the day, as the Events page would. */
function Controlled(args: ComponentProps<typeof MonthCalendar>) {
  const [month, setMonth] = useState(args.month);
  const [day, setDay] = useState(args.day);
  return (
    <MonthCalendar
      {...args}
      month={month}
      day={day}
      onMonthChange={(next) => {
        setMonth(next);
        setDay(undefined);
        args.onMonthChange(next);
      }}
      onDayChange={(next) => {
        setDay(next);
        args.onDayChange(next);
      }}
    />
  );
}

const meta = preview.meta({
  title: "Events/MonthCalendar",
  component: MonthCalendar,
  tags: ["autodocs", "proposed"],
  args: {
    month: { year: 2027, month: 1 },
    day: undefined,
    events: sampleEvents,
    onMonthChange: fn(),
    onDayChange: fn(),
  },
  render: (args) => <Controlled {...args} />,
});

export default meta;

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const day = canvas.getByRole("button", {
      name: /January 2027, day 23 ?, 1 event, EL credit/,
    });
    // January 23, 2027 is a Saturday, the last column.
    await expect(day.closest("td")).toHaveProperty("cellIndex", 6);
    await userEvent.click(day);
    await expect(day).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(
      canvas.getByRole("button", { name: "Show all events in January 2027" }),
    );
    await expect(day).toHaveAttribute("aria-pressed", "false");
    await expect(day).toHaveFocus();
    await userEvent.click(
      canvas.getByRole("button", { name: "Previous month" }),
    );
    await expect(
      canvas.getByRole("heading", { name: "December 2026" }),
    ).toBeVisible();
    await expect(args.onMonthChange).toHaveBeenLastCalledWith({
      year: 2026,
      month: 12,
    });
    await userEvent.click(canvas.getByRole("button", { name: "Next month" }));
    await expect(
      canvas.getByRole("heading", { name: "January 2027" }),
    ).toBeVisible();
  },
});

/** The chosen day turns red. Choosing it again clears it. */
export const DaySelected = meta.story({ args: { day: 28 } });

/** A filter can hide every event on the chosen day. */
export const SelectedDayEmpty = meta.story({
  args: { day: 26 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Show all events in January 2027" }),
    );
    await expect(
      canvas.getByRole("button", { name: "Previous month" }),
    ).toHaveFocus();
  },
});

export const NoEvents = meta.story({
  args: { month: { year: 2027, month: 2 } },
});
