import preview from "#.storybook/preview";

import { HoursSummary } from "./hours-summary";

const meta = preview.meta({
  title: "MyByte/HoursSummary",
  component: HoursSummary,
  tags: ["autodocs", "proposed"],
  args: { counted: 6.75, pending: 4.25, sro: 2.25 },
  decorators: [
    (Story) => (
      <div className="max-w-105 p-2">
        <Story />
      </div>
    ),
  ],
});

export default meta;

/** Before reviewers set the tier, the target is the highest one. */
export const TierPending = meta.story();

export const TierSet = meta.story({ args: { tier: "intermediate" } });

export const Met = meta.story({
  args: { counted: 9.5, pending: 0, sro: 4, tier: "intermediate" },
});

export const NothingYet = meta.story({
  args: { counted: 0, pending: 0, sro: 0 },
});
