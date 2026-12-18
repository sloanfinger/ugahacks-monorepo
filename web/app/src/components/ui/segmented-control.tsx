import { ToggleGroup } from "radix-ui";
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
  options: readonly { value: Value; label: string }[];
  value: Value;
  onValueChange: (value: Value) => void;
  className?: string;
}) {
  return (
    <ToggleGroup.Root
      type="single"
      data-slot="segmented-control"
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        // Radix sends "" when the active item is pressed again. Nothing
        // matches it, so the choice stays.
        const option = options.find((item) => item.value === next);
        if (option) onValueChange(option.value);
      }}
      className={cn(
        "flex w-fit flex-wrap gap-1 rounded-md bg-muted p-1",
        className,
      )}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="min-h-9.5 rounded-sm px-3.5 py-1.5 text-sm font-medium hover:data-[state=off]:bg-card data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

export { SegmentedControl };
