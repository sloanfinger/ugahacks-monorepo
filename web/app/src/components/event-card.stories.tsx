import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import preview from "#.storybook/preview";
import byte from "~/assets/byte-12.webp";

import { EventCard } from "./event-card";
import { Button } from "./ui/button";

/** Stands in for the event's banner, which comes with the Events page. */
const banner = (
  <div className="grid h-full place-items-center surface-brand">
    <img src={byte} alt="" className="size-24 rotate-10" />
  </div>
);

const meta = preview.meta({
  title: "Events/EventCard",
  component: EventCard,
  tags: ["autodocs", "proposed"],
  args: {
    art: banner,
    name: "UGAHacks 12",
    when: "February 5 to 7, 2027 · Miller Learning Center",
    description:
      "Build a project in 36 hours. This is the hackathon for EL credit.",
    children: (
      <Button asChild>
        <a href="#register">
          Register for UGAHacks 12
          <ArrowRightIcon aria-hidden="true" />
        </a>
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div className="max-w-130">
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const Default = meta.story();

/** A past event links to its own site. */
export const Past = meta.story({
  args: {
    name: "CADathon",
    when: "October 24 and 25, 2026 · Driftmier Engineering Center",
    description:
      "Teams built 3D models for engineering challenges at our fall design competition.",
    children: (
      <Button asChild variant="link" size="inline">
        <a href="#cadathon">
          Event site
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </Button>
    ),
  },
});
