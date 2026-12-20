import preview from "#.storybook/preview";
import { footerGroups } from "~/design/navigation";
import { StoryRouter } from "~/design/story-router";

import { SiteFooter } from "./site-footer";

const meta = preview.meta({
  title: "Layout/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs", "proposed"],
  parameters: { layout: "fullscreen" },
  args: { groups: footerGroups },
  decorators: [
    (Story) => (
      <StoryRouter>
        <Story />
      </StoryRouter>
    ),
  ],
});

export default meta;

export const Default = meta.story();
