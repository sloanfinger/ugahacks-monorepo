import { linkOptions } from "@tanstack/react-router";
import preview from "#.storybook/preview";
import { StoryRouter } from "~/design/story-router";

import { ActivityCard } from "./activity-card";

const link = linkOptions({
  to: "/design/mybyte/$page",
  params: { page: "el" },
});

const meta = preview.meta({
  title: "MyByte/ActivityCard",
  component: ActivityCard,
  tags: ["autodocs", "proposed"],
  decorators: [
    (Story) => (
      <StoryRouter>
        <Story />
      </StoryRouter>
    ),
  ],
});

export default meta;

export const NeedsReflection = meta.story({
  args: {
    activity: {
      name: "Intro to circuits",
      date: new Date("2027-01-20T18:00:00-05:00"),
      hosts: ["Robotics Club", "Open Lab"],
      sro: true,
      status: { kind: "reflection", hours: 1.25, link },
    },
    children: "The club has yet to upload attendance. You can write now.",
  },
});

export const RevisionRequested = meta.story({
  args: {
    activity: {
      name: "Prototyping lab",
      date: new Date("2027-01-17T18:00:00-05:00"),
      hosts: ["Design Club"],
      sro: true,
      status: { kind: "revision", hours: 1, link },
    },
  },
});

/** With a link, the student can still edit the reflection. */
export const PendingReview = meta.story({
  args: {
    activity: {
      name: "Git workshop",
      date: new Date("2027-01-15T18:00:00-05:00"),
      hosts: ["Code Collective"],
      sro: false,
      status: { kind: "pending", hours: 1.5, link },
    },
  },
});

export const OverlapHold = meta.story({
  args: {
    activity: {
      name: "Community build night",
      date: new Date("2027-01-12T18:00:00-05:00"),
      hosts: ["Athens Makers"],
      sro: false,
      status: { kind: "overlap", counted: 1.5, held: 0.5 },
    },
    children:
      "Of 2 approved hours, 0.5 h overlaps with Interface design. Reviewers will check that time.",
  },
});

export const Counted = meta.story({
  args: {
    activity: {
      name: "Interface design",
      date: new Date("2027-01-12T18:00:00-05:00"),
      hosts: ["Design Club", "Computing Society"],
      sro: true,
      status: { kind: "counted", hours: 2.25 },
    },
  },
});
