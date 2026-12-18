import css from "~/styles/app.css?raw";

/** The value of a color token in app.css, such as "#ba0c2f" for "primary". */
export function token(name: string) {
  const value = new RegExp(`^  --${name}: (#[\\da-f]{6});`, "m").exec(css)?.[1];
  if (!value) throw new Error(`app.css has no --${name} color`);
  return value;
}

/** Every text color and the surface it sits on. Tests hold each pair to 4.5:1. */
export const textPairs = [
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
  { surface: "accent", text: "accent-foreground", use: "Hover" },
  { surface: "card", text: "destructive", use: "Errors" },
  { surface: "success", text: "success-foreground", use: "Counted hours" },
  { surface: "warning", text: "warning-foreground", use: "Overlap holds" },
  { surface: "sidebar", text: "sidebar-foreground", use: "MyByte sidebar" },
  {
    surface: "sidebar-accent",
    text: "sidebar-accent-foreground",
    use: "Current sidebar page",
  },
] as const;

function luminance(hex: string) {
  const channels = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex.trim());
  if (!channels) throw new Error(`Expected a #rrggbb color, got "${hex}"`);
  const [red = 0, green = 0, blue = 0] = channels.slice(1).map((pair) => {
    const value = parseInt(pair, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The WCAG contrast ratio of two #rrggbb colors, between 1 and 21. */
export function contrast(a: string, b: string) {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort(
    (x, y) => y - x,
  );
  return (light + 0.05) / (dark + 0.05);
}
