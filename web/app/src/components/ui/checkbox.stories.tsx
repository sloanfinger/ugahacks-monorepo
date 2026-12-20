import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import { Checkbox } from "./checkbox";

const meta = preview.meta({
  title: "ui/Checkbox",
  component: Checkbox,
  tags: ["autodocs", "proposed"],
  args: { "aria-label": "This event gives EL credit" },
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await userEvent.keyboard(" ");
    await expect(checkbox).not.toBeChecked();
  },
});

export const Checked = meta.story({ args: { defaultChecked: true } });

/** Some of the items under it are checked. */
export const Indeterminate = meta.story({ args: { checked: "indeterminate" } });

export const Invalid = meta.story({ args: { "aria-invalid": true } });

export const Disabled = meta.story({
  args: { defaultChecked: true, disabled: true },
});
