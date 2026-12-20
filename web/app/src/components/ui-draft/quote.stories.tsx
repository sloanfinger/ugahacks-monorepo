import preview from "#.storybook/preview";

import { Quote } from "./quote";

const meta = preview.meta({
  title: "ui/Quote",
  component: Quote,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: {
    children:
      "I expected the LED to light up as soon as I wired the sensor. It stayed dark, so I measured the voltage across each connection. I found a loose ground and learned how to isolate a wiring problem.",
  },
});
