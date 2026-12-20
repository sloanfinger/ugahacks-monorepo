import { CalendarDaysIcon, ListIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import preview from "#.storybook/preview";

import { SegmentedControl } from "./segmented-control";

const options = [
  { value: "all", label: "All clubs" },
  { value: "action", label: "Needs action" },
];

const meta = preview.meta({
  title: "ui/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs", "proposed"],
  args: {
    label: "Activity filter",
    options,
    value: "all",
    onValueChange: fn(),
  },
});

export default meta;

/** Holds the choice, as a page would. */
function Controlled(args: ComponentProps<typeof SegmentedControl<string>>) {
  const [value, setValue] = useState(args.value);
  return (
    <SegmentedControl
      {...args}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        args.onValueChange(next);
      }}
    />
  );
}

export const Default = meta.story({
  render: (args) => <Controlled {...args} />,
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole("radio", { name: "All clubs" });
    const action = canvas.getByRole("radio", { name: "Needs action" });
    await userEvent.click(action);
    await expect(action).toBeChecked();
    // Radix moves focus just after the key goes down, so hold it as a person would.
    await userEvent.keyboard("{ArrowLeft>}");
    await waitFor(() => expect(all).toBeChecked());
    await userEvent.keyboard("{/ArrowLeft}");
    await expect(all).toHaveFocus();
  },
});

/** Five is the most it should hold. The options wrap on a narrow screen. */
export const FiveOptions = meta.story({
  render: (args) => <Controlled {...args} />,
  args: {
    label: "Event type",
    value: "workshops",
    options: [
      { value: "all", label: "All" },
      { value: "workshops", label: "Workshops" },
      { value: "talks", label: "Talks" },
      { value: "socials", label: "Socials" },
      { value: "hackathons", label: "Hackathons" },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Talks" }));
    await userEvent.keyboard("{ArrowRight>}");
    await waitFor(() =>
      expect(canvas.getByRole("radio", { name: "Socials" })).toBeChecked(),
    );
    await userEvent.keyboard("{/ArrowRight}");
  },
});

export const WithIcons = meta.story({
  render: (args) => <Controlled {...args} />,
  args: {
    label: "View events",
    value: "list",
    options: [
      { value: "list", label: "List", icon: ListIcon },
      { value: "calendar", label: "Calendar", icon: CalendarDaysIcon },
    ],
  },
});
