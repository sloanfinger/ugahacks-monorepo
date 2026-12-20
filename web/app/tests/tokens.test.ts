import { expect, test } from "vitest";
import { contrast, textPairs, token } from "~/design/contrast";
import { cn } from "~/lib/cn";
import css from "~/styles/app.css?raw";

test("contrast matches the WCAG endpoints", () => {
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
  expect(contrast("#777777", "#777777")).toBe(1);
});

test.each(textPairs)("$text on $surface meets 4.5:1", ({ surface, text }) => {
  expect(contrast(token(text), token(surface))).toBeGreaterThanOrEqual(4.5);
});

test.each(["background", "card", "primary", "sidebar"])(
  "the focus ring stands out on %s",
  (surface) => {
    expect(contrast(token("ring"), token(surface))).toBeGreaterThanOrEqual(3);
  },
);

test("every --text-* and --spacing-* token is known to cn()", () => {
  const names = [...css.matchAll(/^ {2}--text-([a-z]+):/gm)].map(([, n]) => n);
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) {
    // Without the entry in cn.ts, the color would replace the size.
    expect(cn(`text-${name}`, "text-primary")).toBe(
      `text-${name} text-primary`,
    );
    expect(cn(`text-${name}`, "text-sm")).toBe("text-sm");
  }
  const gaps = [...css.matchAll(/^ {2}--spacing-([a-z-]+):/gm)];
  expect(gaps.length).toBeGreaterThan(0);
  for (const [, name] of gaps) expect(cn(`p-${name}`, "p-2")).toBe("p-2");
});
