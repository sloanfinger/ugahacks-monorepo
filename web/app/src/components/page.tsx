import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

/** The main area of a page. The header's skip link lands on it. */
export function Page({
  width = "wide",
  className,
  ...props
}: ComponentProps<"main"> & { width?: "wide" | "narrow" }) {
  return (
    <main
      id="content"
      tabIndex={-1}
      className={cn(
        "wrap min-w-0 pt-page pb-page-end",
        width === "narrow" ? "max-w-195" : "max-w-270",
        className,
      )}
      {...props}
    />
  );
}

/** The page title with the red rule under it. Use one per page. */
export function PageHeading({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "mb-[clamp(2rem,3.4vw,3rem)] w-fit border-b-[5px] border-primary px-0.75 pb-3 font-heading text-page sm:border-b-[7px]",
        className,
      )}
      {...props}
    />
  );
}
