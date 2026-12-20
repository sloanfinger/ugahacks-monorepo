import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

/** A list of rows. Put each Item in it with asChild and an li. */
function ItemGroup({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="item-group"
      className={cn("flex flex-col", className)}
      {...props}
    />
  );
}

const itemVariants = cva("flex items-center gap-3.5", {
  variants: {
    variant: {
      // A row in a list, with a line under it.
      default: "border-b py-5",
      // A box on its own, usually a link.
      outline:
        "rounded-md border bg-card p-5.5 text-card-foreground [a]:hover:bg-accent",
    },
  },
  defaultVariants: { variant: "default" },
});

function Item({
  className,
  variant = "default",
  asChild = false,
  ...props
}: ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      className={cn(itemVariants({ variant }), className)}
      {...props}
    />
  );
}

/** An icon before the text. */
function ItemMedia({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-media"
      className={cn("shrink-0 [&_svg]:size-6", className)}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-1.5", className)}
      {...props}
    />
  );
}

function ItemTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-title"
      className={cn("leading-snug font-medium", className)}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

/** A status, a button or an arrow after the text. */
function ItemActions({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  );
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
};
