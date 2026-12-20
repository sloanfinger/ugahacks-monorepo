import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  XIcon,
} from "lucide-react";
import preview from "#.storybook/preview";

import { Button } from "./button";

const meta = preview.meta({
  title: "ui/Button",
  component: Button,
  tags: ["autodocs", "proposed"],
  args: { children: "Save event" },
});

export default meta;

/** The main action. Use one per view. */
export const Default = meta.story();

export const Outline = meta.story({
  args: { variant: "outline", children: "Cancel" },
});

export const Ghost = meta.story({
  args: { variant: "ghost", children: "Show more" },
});

/** For red areas, where the default button would disappear. */
export const Inverted = meta.story({
  args: { variant: "inverted", children: "Register now" },
  decorators: [
    (Story) => (
      <div className="w-fit surface-brand p-6">
        <Story />
      </div>
    ),
  ],
});

/** A text link with the button font. Use asChild, so it is a real link. */
export const Link = meta.story({
  args: {
    variant: "link",
    size: "inline",
    asChild: true,
    children: (
      <a href="#partners">
        Browse partner events
        <ArrowRightIcon aria-hidden="true" />
      </a>
    ),
  },
});

export const Small = meta.story({
  args: {
    size: "sm",
    children: (
      <>
        MyByte
        <ArrowUpRightIcon aria-hidden="true" />
      </>
    ),
  },
});

export const Large = meta.story({ args: { size: "lg" } });

/** The large button on public pages. Its icon sits in a circle. */
export const PublicPage = meta.story({
  args: {
    size: "cta",
    children: (
      <>
        Register for UGAHacks 12
        <ArrowUpRightIcon aria-hidden="true" />
      </>
    ),
  },
});

export const PublicPageOutline = meta.story({
  args: {
    size: "cta",
    variant: "outline",
    children: (
      <>
        Become a sponsor
        <ArrowDownIcon aria-hidden="true" />
      </>
    ),
  },
});

/** An icon alone needs an aria-label. */
export const Icon = meta.story({
  args: {
    variant: "ghost",
    size: "icon",
    "aria-label": "Close",
    children: <XIcon aria-hidden="true" />,
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

/** With asChild, a link takes the look of a button. */
export const AsLink = meta.story({
  args: { asChild: true, children: <a href="#events">See all events</a> },
});
