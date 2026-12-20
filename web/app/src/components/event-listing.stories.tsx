import { ArrowRightIcon } from "lucide-react";
import { expect } from "storybook/test";
import preview from "#.storybook/preview";
import {
  lightSensor,
  portfolioNight,
  sampleEvents,
} from "~/design/sample-events";

import { EventList, EventListing } from "./event-listing";
import { Button } from "./ui/button";

const guideLink = (
  <Button asChild variant="link" size="inline">
    <a href="#el-credit">
      How to earn credit
      <ArrowRightIcon aria-hidden="true" />
    </a>
  </Button>
);

const meta = preview.meta({
  title: "Events/EventListing",
  component: EventListing,
  tags: ["autodocs", "proposed"],
  args: { event: lightSensor, children: guideLink },
  render: (args) => (
    <EventList>
      <EventListing {...args} />
    </EventList>
  ),
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const row = canvas.getByRole("button", { name: "Build a light sensor" });
    await expect(row).toHaveAttribute("aria-expanded", "false");
    // The button covers the whole row, so the place is part of it.
    const place = canvas
      .getByText("Driftmier Engineering Center")
      .getBoundingClientRect();
    await expect(
      canvasElement.ownerDocument.elementFromPoint(
        place.x + place.width / 2,
        place.y + place.height / 2,
      ),
    ).toBe(row);
    await userEvent.click(row);
    await expect(
      canvas.getByRole("link", { name: "How to earn credit" }),
    ).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await expect(row).toHaveAttribute("aria-expanded", "false");
  },
});

export const Open = meta.story({ args: { defaultOpen: true } });

export const NoCredit = meta.story({
  args: { event: portfolioNight, children: undefined },
});

/** The icons take turns in red and blue. */
export const List = meta.story({
  render: () => (
    <EventList>
      {sampleEvents.map((event) => (
        <EventListing key={event.title} event={event}>
          {event.credit && guideLink}
        </EventListing>
      ))}
    </EventList>
  ),
});
