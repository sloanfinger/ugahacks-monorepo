import preview from "#.storybook/preview";

import { RequirementList } from "./requirement-list";
import { Alert } from "./ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const meta = preview.meta({
  title: "MyByte/RequirementList",
  component: RequirementList,
  tags: ["autodocs", "proposed"],
  args: {
    requirements: [
      {
        name: "Information session",
        note: "Completed on Jan 8",
        done: true,
      },
      { name: "Hackathon", note: "0 of 36 hours", done: false },
      { name: "Project", note: "Awaiting project submission", done: false },
    ],
  },
});

export default meta;

export const Default = meta.story();

/** As it looks on the EL progress page. */
export const InCard = meta.story({
  render: (args) => (
    <Card className="max-w-105">
      <CardHeader>
        <CardTitle>Other requirements</CardTitle>
      </CardHeader>
      <CardContent>
        <RequirementList {...args} />
      </CardContent>
      <CardContent>
        <Alert variant="accent">
          UGA gives final approval outside MyByte. This page shows your progress
          only.
        </Alert>
      </CardContent>
    </Card>
  ),
});
