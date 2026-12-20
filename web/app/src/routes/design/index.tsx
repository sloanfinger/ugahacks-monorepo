import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarClockIcon,
  CheckIcon,
  Clock3Icon,
  LayersIcon,
  PencilLineIcon,
} from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { Page, PageHeading } from "~/components/page";
import { Alert } from "~/components/ui/alert";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Checkbox } from "~/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldPair,
} from "~/components/ui/field";
import { HoursMeter } from "~/components/ui/hours-meter";
import { Input } from "~/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "~/components/ui/native-select";
import { SegmentedControl } from "~/components/ui/segmented-control";
import { Textarea } from "~/components/ui/textarea";
import { contrast, textPairs, token } from "~/design/contrast";
import { DesignFrame } from "~/design/frame";
import { sections } from "~/design/navigation";

export const Route = createFileRoute("/design/")({
  head: () => ({ meta: [{ title: "Design system | UGAHacks" }] }),
  component: DesignSystem,
});

function Section({
  id,
  intro,
  children,
}: {
  id: (typeof sections)[number]["id"];
  intro: string;
  children: ReactNode;
}) {
  const title = sections.find((section) => section.id === id)?.title;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-4 border-t py-section"
    >
      <h2 id={`${id}-title`} className="font-heading text-section">
        {title}
      </h2>
      <p className="mt-4 mb-10 max-w-[60ch] text-muted-foreground">{intro}</p>
      <div className="grid gap-12">{children}</div>
    </section>
  );
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-5">
      <h3 className="text-subtitle">{title}</h3>
      {children}
    </div>
  );
}

function Colors() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {textPairs.map(({ surface, text, use }) => (
        <li
          key={`${surface}/${text}`}
          className="grid gap-1 rounded-xl border p-5"
          style={{
            backgroundColor: `var(--${surface})`,
            color: `var(--${text})`,
          }}
        >
          <span className="font-semibold">{use}</span>
          <code className="text-caption">
            {text} on {surface}
          </code>
          <span className="text-caption">
            {token(text)} on {token(surface)},{" "}
            {contrast(token(text), token(surface)).toFixed(1)}:1
          </span>
        </li>
      ))}
    </ul>
  );
}

const headings = [
  {
    name: "text-page",
    use: "One per page",
    className: "font-heading text-page",
    sample: "Hi, Alex!",
  },
  {
    name: "text-section",
    use: "Public sections",
    className: "font-heading text-section",
    sample: "Every case needs a team.",
  },
  {
    name: "text-title",
    use: "Panel titles",
    className: "font-heading text-title",
    sample: "Involvement hours",
  },
  {
    name: "text-subtitle",
    use: "Items in a list. Set in Geist",
    className: "text-subtitle",
    sample: "Intro to circuits",
  },
  {
    name: "text-stat",
    use: "One number that matters",
    className: "text-stat",
    sample: "6.75",
  },
  {
    name: "text-base",
    use: "Body text",
    className: "text-base",
    sample: "Meet teammates on Friday and demo your project on Sunday.",
  },
  {
    name: "text-ui",
    use: "Buttons, labels and panel text",
    className: "text-ui",
    sample: "Hours count once attendance is verified.",
  },
  {
    name: "text-caption",
    use: "Badges and small notes",
    className: "text-caption",
    sample: "6.75 h counted, 4.25 h pending",
  },
];

const spaces = [
  { name: "panel", use: "Inside a panel", className: "w-panel" },
  { name: "panels", use: "Between panels", className: "w-panels" },
  { name: "page", use: "Above a page heading", className: "w-page" },
  {
    name: "section",
    use: "Above and below a public section",
    className: "w-section",
  },
  { name: "page-end", use: "Below page content", className: "w-page-end" },
];

const corners = [
  { name: "xs", use: "Badges, 4 px", className: "rounded-xs" },
  { name: "sm", use: "Inside a control, 8 px", className: "rounded-sm" },
  { name: "md", use: "Controls, 12 px", className: "rounded-md" },
  { name: "xl", use: "Panels, 18 px", className: "rounded-xl" },
];

function Form() {
  const id = useId();
  const [name, setName] = useState("Build a light sensor");
  const missing = name.trim() === "";
  return (
    <Card className="max-w-195">
      <CardHeader>
        <CardTitle>Edit event</CardTitle>
        <CardDescription>Clear the event name to see an error.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field data-invalid={missing}>
            <FieldLabel htmlFor={`${id}-name`}>Event name</FieldLabel>
            <Input
              id={`${id}-name`}
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={missing}
              aria-describedby={missing ? `${id}-name-error` : undefined}
            />
            {missing && (
              <FieldError id={`${id}-name-error`}>
                Enter an event name.
              </FieldError>
            )}
          </Field>
          <FieldPair>
            <Field>
              <FieldLabel htmlFor={`${id}-hours`}>
                EL involvement hours
              </FieldLabel>
              <Input
                id={`${id}-hours`}
                type="number"
                min={0}
                step={0.25}
                defaultValue={1.5}
                aria-describedby={`${id}-hours-help`}
              />
              <FieldDescription id={`${id}-hours-help`}>
                Use quarter hours. Enter 0 for no EL credit.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-host`}>Host</FieldLabel>
              <Input id={`${id}-host`} readOnly defaultValue="Robotics Club" />
            </Field>
          </FieldPair>
          <Field>
            <FieldLabel htmlFor={`${id}-about`}>Public description</FieldLabel>
            <Textarea
              id={`${id}-about`}
              placeholder="Say what students will do and what to bring."
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-visible`}>Visibility</FieldLabel>
            <NativeSelect id={`${id}-visible`}>
              <NativeSelectOption>Publish on Events</NativeSelectOption>
              <NativeSelectOption>Draft</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id={`${id}-credit`} defaultChecked />
            <FieldLabel htmlFor={`${id}-credit`}>
              This event gives EL credit
            </FieldLabel>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button size="lg">Save event</Button>
        <Button size="lg" variant="outline">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  );
}

function Filter() {
  const [view, setView] = useState<"all" | "action">("all");
  return (
    <SegmentedControl
      label="Activity filter"
      value={view}
      onValueChange={setView}
      options={[
        { value: "all", label: "All clubs" },
        { value: "action", label: "Needs action" },
      ]}
    />
  );
}

function DesignSystem() {
  return (
    <DesignFrame>
      <Page className="pb-0">
        <PageHeading>Design system</PageHeading>
        <p className="mb-16 max-w-[60ch] text-muted-foreground">
          The colors, type and parts that the organization site and MyByte
          share. The names below are Tailwind classes or files in{" "}
          <code className="text-foreground">src/components</code>. All names and
          hours are samples.
        </p>

        <Section
          id="color"
          intro="Bulldog Red on charcoal. Red marks the main action, the current page and anything waiting on the reader. Every pair below meets the 4.5:1 contrast minimum."
        >
          <Colors />
        </Section>

        <Section
          id="type"
          intro="Raleway for headings and Geist for everything else. Large sizes shrink with the window."
        >
          <ul className="grid">
            {headings.map(({ name, use, className, sample }) => (
              <li
                key={name}
                className="grid items-center gap-3 border-b py-6 sm:grid-cols-[13rem_1fr]"
              >
                <span>
                  <code className="text-sm">{name}</code>
                  <span className="block text-caption text-muted-foreground">
                    {use}
                  </span>
                </span>
                <span className={className}>{sample}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="space"
          intro="These gaps grow with the window. Use the plain Tailwind steps for anything smaller."
        >
          <ul className="grid gap-5">
            {spaces.map(({ name, use, className }) => (
              <li
                key={name}
                className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[13rem_1fr]"
              >
                <span>
                  <code className="text-sm">{name}</code>
                  <span className="block text-caption text-muted-foreground">
                    {use}
                  </span>
                </span>
                <span className={`h-5 bg-primary ${className}`} />
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {corners.map(({ name, use, className }) => (
              <li
                key={name}
                className={`grid min-h-28 content-end border border-input bg-card p-4 ${className}`}
              >
                <code className="text-sm">rounded-{name}</code>
                <span className="text-caption text-muted-foreground">
                  {use}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="controls"
          intro="One filled button per view. Every control takes the same white focus ring. Press Tab to see it."
        >
          <Example title="Buttons">
            <div className="flex flex-wrap items-center gap-4">
              <Button>
                Submit reflection
                <ArrowRightIcon />
              </Button>
              <Button variant="outline">Cancel</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link" size="inline">
                Browse partner events
                <ArrowRightIcon />
              </Button>
              <Button disabled>Disabled</Button>
              <Button size="sm">
                MyByte
                <ArrowUpRightIcon />
              </Button>
            </div>
          </Example>
          <Example title="Public page buttons">
            <div className="flex flex-wrap items-center gap-5">
              <Button size="cta">
                Register for UGAHacks 12
                <ArrowUpRightIcon />
              </Button>
              <Button size="cta" variant="outline">
                Become a sponsor
                <ArrowDownIcon />
              </Button>
            </div>
          </Example>
          <Example title="View switch">
            <Filter />
          </Example>
          <Example title="Form">
            <Form />
          </Example>
        </Section>

        <Section
          id="panels"
          intro="A red panel is for the first thing to do on a page. Status badges always pair their color with an icon and words."
        >
          <div className="grid gap-panels md:grid-cols-2">
            <Card variant="brand">
              <CardHeader>
                <CardTitle>UGAHacks 12</CardTitle>
                <CardDescription>
                  Feb 5 to 7, 2027 at the Miller Learning Center
                </CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button variant="inverted">
                  Register now
                  <ArrowRightIcon />
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Involvement hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <p>
                    <span className="text-stat">6.75</span>{" "}
                    <span className="text-muted-foreground">
                      of 12 h counted, 4.25 h pending
                    </span>
                  </p>
                  <HoursMeter counted={6.75} pending={4.25} target={12} />
                </div>
              </CardContent>
            </Card>
          </div>
          <Example title="Status">
            <div className="flex flex-wrap gap-3">
              <Badge>
                <PencilLineIcon />
                Needs a reflection
              </Badge>
              <Badge variant="secondary">
                <Clock3Icon />
                Pending review
              </Badge>
              <Badge variant="success">
                <CheckIcon />
                Verified and counted
              </Badge>
              <Badge variant="warning">
                <LayersIcon />
                Overlap hold
              </Badge>
            </div>
          </Example>
          <Example title="Notices">
            <Alert>
              <CalendarClockIcon />
              Aim to submit by Jan 31. You can still submit or edit after that
              date.
            </Alert>
            <Alert variant="accent">
              UGA gives final approval outside MyByte. This page shows your
              progress only.
            </Alert>
          </Example>
        </Section>
      </Page>
    </DesignFrame>
  );
}
