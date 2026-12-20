import { useState } from "react";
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

function Filter() {
  const [value, setValue] = useState("all");
  return (
    <SegmentedControl
      label="Activity filter"
      options={options}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const Default = meta.story({
  render: () => <Filter />,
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
});
