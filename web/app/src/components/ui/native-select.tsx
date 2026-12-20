import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

/** The browser's own select, which opens the system picker on phones. */
function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <div
      data-slot="native-select-wrapper"
      className={cn(
        "relative w-full has-[select:disabled]:opacity-50",
        size === "sm" && "w-fit",
        className,
      )}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className="min-h-13.5 w-full min-w-0 appearance-none truncate rounded-md border border-input bg-card py-3.5 pr-10 pl-4 text-base font-[450] text-foreground disabled:cursor-not-allowed aria-invalid:border-destructive data-[size=sm]:min-h-11 data-[size=sm]:py-1.5 data-[size=sm]:pl-3 data-[size=sm]:text-ui data-[size=sm]:font-medium"
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

function NativeSelectOption({ className, ...props }: ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-card text-foreground", className)}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOption };
