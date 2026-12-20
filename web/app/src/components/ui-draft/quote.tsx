import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

/** Someone else's words, such as a student's reflection. */
function Quote({ className, ...props }: ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="quote"
      className={cn(
        "border-l-3 border-primary pl-5 leading-relaxed whitespace-pre-line",
        className,
      )}
      {...props}
    />
  );
}

export { Quote };
