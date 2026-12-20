import { CalendarSearchIcon } from "lucide-react";
import preview from "#.storybook/preview";
import { Button } from "~/components/ui/button";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty";

const meta = preview.meta({
  title: "ui/Empty",
  component: Empty,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: {
    children: (
      <>
        <EmptyHeader>
          <EmptyMedia>
            <CalendarSearchIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>No events match this view</EmptyTitle>
          <EmptyDescription>Try another month or filter.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline">Clear filters</Button>
        </EmptyContent>
      </>
    ),
  },
});

export const TextOnly = meta.story({
  args: {
    children: (
      <EmptyHeader>
        <EmptyTitle>You're caught up</EmptyTitle>
        <EmptyDescription>No reflections need your attention.</EmptyDescription>
      </EmptyHeader>
    ),
  },
});
