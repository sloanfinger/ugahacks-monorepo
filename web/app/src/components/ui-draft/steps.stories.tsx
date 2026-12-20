import preview from "#.storybook/preview";

import { Steps } from "./steps";

const meta = preview.meta({
  title: "ui/Steps",
  component: Steps,
  tags: ["autodocs", "proposed"],
  args: {
    label: "Registration steps",
    steps: ["Your details", "Event needs", "Review"],
    current: 1,
  },
});

export default meta;

export const Default = meta.story();

export const LastStep = meta.story({ args: { current: 3 } });
