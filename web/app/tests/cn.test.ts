import { expect, test } from "vitest";
import { cn } from "~/lib/cn";
import css from "~/styles/app.css?raw";

test("every --text-* and --spacing-* token is known to cn()", () => {
  const sizes = [...css.matchAll(/^ {2}--text-([a-z]+):/gm)];
  expect(sizes.length).toBeGreaterThan(0);
  for (const [, name] of sizes) {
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
