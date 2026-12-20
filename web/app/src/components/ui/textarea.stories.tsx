import preview from "#.storybook/preview";

import { Textarea } from "./textarea";

const meta = preview.meta({
  title: "ui/Textarea",
  component: Textarea,
  tags: ["autodocs", "proposed"],
  // In a form, use Field and FieldLabel instead of aria-label.
  args: { "aria-label": "Public description" },
});

export default meta;

export const Default = meta.story({
  args: {
    defaultValue:
      "Students wire a light sensor to a small board and take it home. Bring a laptop if you have one.",
  },
});

export const Placeholder = meta.story({
  args: { placeholder: "Say what students will do and what to bring." },
});

export const Invalid = meta.story({ args: { "aria-invalid": true } });

export const ReadOnly = meta.story({
  args: { readOnly: true, defaultValue: "Bring a laptop if you have one." },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Bring a laptop if you have one." },
});
