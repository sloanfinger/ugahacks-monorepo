import { ArrowRightIcon } from "lucide-react";
import preview from "#.storybook/preview";

import { Confirmation } from "./confirmation";
import { Button } from "./ui/button";

const meta = preview.meta({
  title: "MyByte/Confirmation",
  component: Confirmation,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Registration = meta.story({
  args: {
    title: "You're registered!",
    description: (
      <>
        <p>UGAHacks 12 · Feb 5 to 7, 2027 · Miller Learning Center</p>
        <p>Show your MyByte pass at check-in.</p>
      </>
    ),
    children: (
      <>
        <Button asChild>
          <a href="#dashboard">
            Go to dashboard
            <ArrowRightIcon aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="link" size="inline">
          <a href="#registration">Edit registration</a>
        </Button>
      </>
    ),
  },
});
