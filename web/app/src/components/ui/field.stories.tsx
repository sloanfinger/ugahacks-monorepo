import preview from "#.storybook/preview";

import { Checkbox } from "./checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldPair,
  FieldSet,
} from "./field";
import { Input } from "./input";

const meta = preview.meta({
  title: "ui/Field",
  component: Field,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: {
    children: (
      <>
        <FieldLabel htmlFor="field-hours">EL involvement hours</FieldLabel>
        <Input
          id="field-hours"
          type="number"
          min={0}
          step={0.25}
          defaultValue={1.5}
          aria-describedby="field-hours-help"
        />
        <FieldDescription id="field-hours-help">
          Use quarter hours. Enter 0 for no EL credit.
        </FieldDescription>
      </>
    ),
  },
});

/** Set data-invalid on the field and aria-invalid on the control. */
export const Invalid = meta.story({
  args: {
    "data-invalid": true,
    children: (
      <>
        <FieldLabel htmlFor="field-name">Event name</FieldLabel>
        <Input
          id="field-name"
          aria-invalid
          aria-describedby="field-name-error"
        />
        <FieldError id="field-name-error">Enter an event name.</FieldError>
      </>
    ),
  },
});

export const Horizontal = meta.story({
  args: {
    orientation: "horizontal",
    children: (
      <>
        <Checkbox id="field-credit" defaultChecked />
        <FieldLabel htmlFor="field-credit">
          This event gives EL credit
        </FieldLabel>
      </>
    ),
  },
});

export const Disabled = meta.story({
  args: {
    "data-disabled": true,
    children: (
      <>
        <FieldLabel htmlFor="field-host">Host</FieldLabel>
        <Input id="field-host" disabled defaultValue="Robotics Club" />
      </>
    ),
  },
});

export const DisabledHorizontal = meta.story({
  args: {
    orientation: "horizontal",
    "data-disabled": true,
    children: (
      <>
        <Checkbox id="field-roster" disabled />
        <FieldLabel htmlFor="field-roster">Export rosters</FieldLabel>
      </>
    ),
  },
});

/** FieldPair puts two short fields side by side. They stack on phones. */
export const Pair = meta.story({
  render: () => (
    <FieldGroup>
      <FieldPair>
        <Field>
          <FieldLabel htmlFor="field-start">Starts</FieldLabel>
          <Input id="field-start" type="time" defaultValue="18:00" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-end">Ends</FieldLabel>
          <Input id="field-end" type="time" defaultValue="19:30" />
        </Field>
      </FieldPair>
    </FieldGroup>
  ),
});

/** A legend names a group of related checkboxes. */
export const Set = meta.story({
  render: () => (
    <FieldSet>
      <FieldLegend>Remind me about</FieldLegend>
      <Field orientation="horizontal">
        <Checkbox id="field-events" defaultChecked />
        <FieldLabel htmlFor="field-events">Events I signed up for</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="field-reflections" />
        <FieldLabel htmlFor="field-reflections">
          Reflections I haven't written
        </FieldLabel>
      </Field>
    </FieldSet>
  ),
});
