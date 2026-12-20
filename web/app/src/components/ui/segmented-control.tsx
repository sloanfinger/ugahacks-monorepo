import type { LucideIcon } from "lucide-react";
import { RadioGroup } from "radix-ui";
import { cn } from "~/lib/cn";

/** A choice between two to five views of the same content. One is always on. */
function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
}: {
  label: string;
  options: readonly { value: Value; label: string; icon?: LucideIcon }[];
  value: Value;
  onValueChange: (value: Value) => void;
  className?: string;
}) {
  return (
    <RadioGroup.Root
      data-slot="segmented-control"
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next);
        if (option) onValueChange(option.value);
      }}
      className={cn(
        "flex w-fit flex-wrap gap-1 rounded-md bg-muted p-1",
        className,
      )}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          // The underline marks the choice for people who can't tell the red from the gray.
          className="inline-flex min-h-9.5 items-center justify-center gap-2 rounded-sm px-3.5 py-1.5 text-sm font-medium decoration-2 underline-offset-4 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:underline hover:data-[state=unchecked]:bg-card"
        >
          {option.icon && (
            <option.icon aria-hidden="true" className="size-4 shrink-0" />
          )}
          {option.label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

export { SegmentedControl };
