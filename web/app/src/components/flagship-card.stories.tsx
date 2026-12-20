import { ArrowRightIcon } from "lucide-react";
import preview from "#.storybook/preview";
import byte from "~/assets/byte-12.webp";

import { FlagshipCard } from "./flagship-card";
import { Button } from "./ui/button";

const meta = preview.meta({
  title: "MyByte/FlagshipCard",
  component: FlagshipCard,
  tags: ["autodocs", "proposed"],
  args: {
    status: "Registration open",
    name: "UGAHacks 12",
    dates: "Feb 5 to 7, 2027",
    place: "Miller Learning Center",
    art: byte,
    children: (
      <Button asChild variant="inverted">
        <a href="#register">
          Register now
          <ArrowRightIcon aria-hidden="true" />
        </a>
      </Button>
    ),
  },
});

export default meta;

export const Default = meta.story();

export const Registered = meta.story({
  args: {
    status: "Registered",
    children: (
      <Button asChild variant="inverted">
        <a href="#confirmation">
          View confirmation
          <ArrowRightIcon aria-hidden="true" />
        </a>
      </Button>
    ),
  },
});
