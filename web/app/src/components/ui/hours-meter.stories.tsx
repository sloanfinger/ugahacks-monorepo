import preview from "#.storybook/preview";

import { HoursMeter } from "./hours-meter";

const meta = preview.meta({
  title: "ui/HoursMeter",
  component: HoursMeter,
  tags: ["autodocs", "proposed"],
  args: { counted: 6.75, pending: 4.25, target: 12 },
  // Screen readers skip the bar, so the numbers are always next to it.
  render: (args) => (
    <div className="grid gap-4">
      <p>
        {args.counted} of {args.target} h counted, {args.pending ?? 0} h pending
      </p>
      <HoursMeter {...args} />
    </div>
  ),
});

export default meta;

export const Default = meta.story();

export const Empty = meta.story({ args: { counted: 0, pending: 0 } });

export const OnlyPending = meta.story({ args: { counted: 0, pending: 3 } });

export const Complete = meta.story({ args: { counted: 12, pending: 0 } });

/** Pending hours past the target are cut off, so the bar never overflows. */
export const OverTarget = meta.story({ args: { counted: 10, pending: 6 } });
