import { CalendarClockIcon, CircleAlertIcon } from "lucide-react";
import preview from "#.storybook/preview";

import { Alert } from "./alert";

const meta = preview.meta({
  title: "ui/Alert",
  component: Alert,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: {
    children: (
      <>
        <CalendarClockIcon aria-hidden="true" />
        Aim to submit by Jan 31. You can still submit or edit after that date.
      </>
    ),
  },
});

/** A rule that the reader should not miss. */
export const Accent = meta.story({
  args: {
    variant: "accent",
    children:
      "UGA gives final approval outside MyByte. This page shows your progress only.",
  },
});

/** The only variant that interrupts a screen reader. */
export const Destructive = meta.story({
  args: {
    variant: "destructive",
    children: (
      <>
        <CircleAlertIcon aria-hidden="true" />
        Your reflection was not saved. Try again.
      </>
    ),
  },
});
