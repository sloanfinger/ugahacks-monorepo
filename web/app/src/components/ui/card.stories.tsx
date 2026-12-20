import { ArrowRightIcon } from "lucide-react";
import preview from "#.storybook/preview";

import { Badge } from "./badge";
import { Button } from "./button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = preview.meta({
  title: "ui/Card",
  component: Card,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Intro to circuits</CardTitle>
          <CardDescription>Robotics Club, Friday at 6 PM</CardDescription>
        </CardHeader>
        <CardContent>
          Build a light sensor and take it home. No experience needed.
        </CardContent>
        <CardFooter>
          <Button>Save my spot</Button>
        </CardFooter>
      </>
    ),
  },
});

/** The one thing on a page that needs attention first. */
export const Brand = meta.story({
  args: {
    variant: "brand",
    children: (
      <>
        <CardHeader>
          <CardTitle>UGAHacks 12</CardTitle>
          <CardDescription>
            Feb 5 to 7, 2027 at the Miller Learning Center
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="inverted">
            Register now
            <ArrowRightIcon aria-hidden="true" />
          </Button>
        </CardFooter>
      </>
    ),
  },
});

/** CardAction sits at the top right, beside the title. */
export const WithAction = meta.story({
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Reflections</CardTitle>
          <CardDescription>Two events are waiting on you.</CardDescription>
          <CardAction>
            <Badge>2 to write</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>Write each one while you still remember it.</CardContent>
      </>
    ),
  },
});

/** For the main figures on a page. Use it once. */
export const Outlined = meta.story({
  args: {
    variant: "outlined",
    children: (
      <CardHeader>
        <CardTitle>Involvement hours</CardTitle>
        <CardDescription>6.75 of 12 hours counted</CardDescription>
      </CardHeader>
    ),
  },
  decorators: [
    (Story) => (
      <div className="p-2">
        <Story />
      </div>
    ),
  ],
});

/** For cards in a list. */
export const Small = meta.story({
  args: {
    size: "sm",
    children: (
      <>
        <CardHeader>
          <CardDescription>Jan 15 · Code Collective</CardDescription>
        </CardHeader>
        <CardContent>1.5 h pending</CardContent>
      </>
    ),
  },
});
