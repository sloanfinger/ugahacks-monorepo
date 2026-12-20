import preview from "#.storybook/preview";

import { Input } from "./input";

const meta = preview.meta({
  title: "ui/Input",
  component: Input,
  tags: ["autodocs", "proposed"],
  // In a form, use Field and FieldLabel instead of aria-label.
  args: { "aria-label": "Event name" },
});

export default meta;

export const Default = meta.story({
  args: { defaultValue: "Build a light sensor" },
});

export const Placeholder = meta.story({
  args: { placeholder: "Build a light sensor" },
});

export const Invalid = meta.story({ args: { "aria-invalid": true } });

export const ReadOnly = meta.story({
  args: { readOnly: true, defaultValue: "Robotics Club" },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Robotics Club" },
});
