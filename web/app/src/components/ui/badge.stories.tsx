import {
  CheckIcon,
  Clock3Icon,
  LayersIcon,
  PencilLineIcon,
} from "lucide-react";
import preview from "#.storybook/preview";

import { Badge } from "./badge";

const meta = preview.meta({
  title: "ui/Badge",
  component: Badge,
  tags: ["autodocs", "proposed"],
});

export default meta;

/** Red, because the reader has something to do. */
export const Default = meta.story({
  args: {
    children: (
      <>
        <PencilLineIcon aria-hidden="true" />
        Needs a reflection
      </>
    ),
  },
});

export const Secondary = meta.story({
  args: {
    variant: "secondary",
    children: (
      <>
        <Clock3Icon aria-hidden="true" />
        Pending review
      </>
    ),
  },
});

export const Success = meta.story({
  args: {
    variant: "success",
    children: (
      <>
        <CheckIcon aria-hidden="true" />
        Verified and counted
      </>
    ),
  },
});

export const Warning = meta.story({
  args: {
    variant: "warning",
    children: (
      <>
        <LayersIcon aria-hidden="true" />
        Overlap hold
      </>
    ),
  },
});
