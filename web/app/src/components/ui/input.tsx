import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

function Input({ className, type, ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-13.5 w-full min-w-0 rounded-md border border-input bg-card px-4 py-3.5 text-base font-[450] selection:bg-primary placeholder:text-muted-foreground read-only:bg-muted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
