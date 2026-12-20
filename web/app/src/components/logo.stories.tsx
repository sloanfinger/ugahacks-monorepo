import preview from "#.storybook/preview";

import { Logo } from "./logo";

const meta = preview.meta({
  title: "Layout/Logo",
  component: Logo,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story();
