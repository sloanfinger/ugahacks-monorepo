import preview from "#.storybook/preview";

import { Page, PageHeading } from "./page";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

const content = (
  <>
    <PageHeading>Registration</PageHeading>
    <Card>
      <CardHeader>
        <CardTitle>Your details</CardTitle>
        <CardDescription>The page sets the width of this card.</CardDescription>
      </CardHeader>
    </Card>
  </>
);

const meta = preview.meta({
  title: "Layout/Page",
  component: Page,
  tags: ["autodocs", "proposed"],
  parameters: { layout: "fullscreen" },
  args: { children: content },
});

export default meta;

export const Default = meta.story();

/** For forms and for pages with one column. */
export const Narrow = meta.story({ args: { width: "narrow" } });
