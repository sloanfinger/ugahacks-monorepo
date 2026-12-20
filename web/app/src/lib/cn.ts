import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge doesn't read app.css. Without these names it takes text-title
// for a color and drops it when a text color follows.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "page",
        "section",
        "title",
        "subtitle",
        "stat",
        "ui",
        "caption",
        "logo",
        "wordmark",
      ],
      spacing: ["panel", "panels", "section", "page", "page-end"],
    },
  },
});

export function cn(...classes: ClassValue[]) {
  return merge(clsx(classes));
}
