import { ArrowUpRightIcon } from "lucide-react";
import preview from "#.storybook/preview";
import { headerLinks } from "~/design/navigation";
import { StoryRouter } from "~/design/story-router";

import { SiteHeader } from "./site-header";
import { Button } from "./ui/button";

/** Below 851 pixels, the links fold into a menu. */
const meta = preview.meta({
  title: "Layout/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs", "proposed"],
  parameters: { layout: "fullscreen" },
  args: {
    links: headerLinks,
    action: (
      <Button asChild size="sm">
        <a href="#mybyte">
          MyByte
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <StoryRouter>
        <Story />
        <main id="content" className="wrap py-8 text-muted-foreground">
          Page content
        </main>
      </StoryRouter>
    ),
  ],
});

export default meta;

export const Default = meta.story();
