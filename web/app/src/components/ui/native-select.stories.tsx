import preview from "#.storybook/preview";

import { NativeSelect, NativeSelectOption } from "./native-select";

const meta = preview.meta({
  title: "ui/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs", "proposed"],
  // In a form, use Field and FieldLabel instead of aria-label.
  args: {
    "aria-label": "Visibility",
    children: (
      <>
        <NativeSelectOption>Publish on Events</NativeSelectOption>
        <NativeSelectOption>Draft</NativeSelectOption>
      </>
    ),
  },
});

export default meta;

export const Default = meta.story();

/** For a choice outside a form, such as the organization in the sidebar. */
export const Small = meta.story({ args: { size: "sm" } });

export const Invalid = meta.story({ args: { "aria-invalid": true } });

export const Disabled = meta.story({ args: { disabled: true } });
