import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";
import { lightSensor, portfolioNight } from "~/design/sample-events";

import { ManagedEventCard } from "./managed-event-card";

const meta = preview.meta({
  title: "MyByte/ManagedEventCard",
  component: ManagedEventCard,
  tags: ["autodocs", "proposed"],
  args: { event: lightSensor, published: true, onEdit: fn() },
});

export default meta;

export const Published = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Edit Build a light sensor" }),
    );
    await expect(args.onEdit).toHaveBeenCalledOnce();
  },
});

export const Draft = meta.story({
  args: { event: portfolioNight, published: false },
});
