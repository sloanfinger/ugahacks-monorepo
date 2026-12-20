import { fn } from "storybook/test";
import preview from "#.storybook/preview";
import { personalLinks, workspaceLinks } from "~/design/navigation";
import { StoryRouter } from "~/design/story-router";

import { MyByteLayout } from "./mybyte-layout";
import { Page, PageHeading } from "./page";

/** Below 1061 pixels, the sidebar becomes a drawer. */
const meta = preview.meta({
  title: "Layout/MyByteLayout",
  component: MyByteLayout,
  tags: ["autodocs", "proposed"],
  parameters: { layout: "fullscreen" },
  args: {
    navigation: {
      personal: personalLinks,
      onSignOut: fn(),
      workspace: {
        organizations: ["Robotics Club", "UGAHacks"],
        current: "Robotics Club",
        onChange: fn(),
        links: workspaceLinks,
      },
    },
    children: (
      <Page>
        <PageHeading>Dashboard</PageHeading>
      </Page>
    ),
  },
  decorators: [
    (Story) => (
      <StoryRouter>
        <Story />
      </StoryRouter>
    ),
  ],
});

export default meta;

export const Organizer = meta.story();

/** Someone who doesn't run an organization sees only their own links. */
export const Student = meta.story({
  args: { navigation: { personal: personalLinks, onSignOut: fn() } },
});
