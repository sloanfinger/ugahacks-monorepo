import type {
  ContrastPair,
  DisallowedPair,
} from "@devdogsuga/design-kit/vitest";

/** Every text color and the surface it sits on. Tests hold each pair to 4.5:1. */
const textPairs = [
  { surface: "background", text: "foreground", use: "Page text" },
  { surface: "background", text: "muted-foreground", use: "Secondary text" },
  { surface: "card", text: "card-foreground", use: "Panels and fields" },
  { surface: "card", text: "muted-foreground", use: "Secondary panel text" },
  {
    surface: "primary",
    text: "primary-foreground",
    use: "Buttons and red areas",
  },
  { surface: "muted", text: "muted-foreground", use: "Notices" },
  { surface: "muted", text: "foreground", use: "Calendar days with events" },
  { surface: "qr", text: "qr-foreground", use: "The check-in QR code" },
  { surface: "accent", text: "accent-foreground", use: "Hover" },
  { surface: "card", text: "destructive", use: "Errors" },
  { surface: "success", text: "success-foreground", use: "Counted hours" },
  { surface: "warning", text: "warning-foreground", use: "Overlap holds" },
  {
    surface: "success-foreground",
    text: "success",
    use: "EL mark in the calendar",
  },
  {
    surface: "foreground",
    text: "background",
    use: "Event count in the calendar",
  },
  { surface: "event-red", text: "event-red-foreground", use: "Event icons" },
  { surface: "event-blue", text: "event-blue-foreground", use: "Event icons" },
  { surface: "sidebar", text: "sidebar-foreground", use: "MyByte sidebar" },
  {
    surface: "sidebar-accent",
    text: "sidebar-accent-foreground",
    use: "Current sidebar page",
  },
] as const;

/** The pairs that the design-kit test and Storybook's Foundations page measure. */
export const contrastPairs: ContrastPair[] = [
  ...textPairs.map(({ surface, text, use }) => ({
    foreground: text,
    background: surface,
    use,
  })),
  ...["background", "card", "primary", "sidebar"].map((background) => ({
    foreground: "ring",
    background,
    use: `Focus ring on ${background}`,
    minimum: 3,
  })),
];
export const disallowedPairs: DisallowedPair[] = [];
