import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

const alertVariants = cva(
  "flex w-full items-start gap-3 rounded-md bg-muted p-5 text-ui [&>svg]:mt-0.75 [&>svg]:size-4.5 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        // A rule the reader should not miss, such as who approves EL credit.
        accent: "border-l-4 border-primary text-muted-foreground",
        destructive: "border-l-4 border-destructive text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

/**
 * Stock shadcn/ui gives every alert role="alert", which interrupts screen
 * readers. Here only the destructive variant does.
 */
function Alert({
  className,
  variant = "default",
  ...props
}: ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role={variant === "destructive" ? "alert" : undefined}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Alert };
