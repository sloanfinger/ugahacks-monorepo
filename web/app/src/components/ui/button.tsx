import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-ui leading-[1.4] font-semibold whitespace-nowrap transition-[background-color,translate] duration-150 active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        // For red areas, where the default button would disappear.
        inverted: "bg-white text-primary hover:bg-white/90",
        outline: "border border-input bg-card text-foreground hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        // A text link with the button font. The label needs no box around it.
        link: "font-medium text-foreground underline-offset-5 hover:underline active:translate-y-0",
      },
      size: {
        default: "min-h-11 px-5 py-2",
        sm: "min-h-9 px-3 py-1.5",
        lg: "min-h-12.5 px-5 py-2",
        // The large public-page button. Its icon sits in a circle.
        cta: "group/cta min-h-13.5 gap-3.5 rounded-[14px] py-2 pr-2.5 pl-5 text-base tracking-[-0.015em] [&_svg]:size-8.75! [&_svg]:rounded-full [&_svg]:bg-current/14 [&_svg]:stroke-[2.5] [&_svg]:p-2 [&_svg]:transition-transform hover:[&_svg]:-rotate-12",
        icon: "size-11",
        inline: "min-h-0 p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
