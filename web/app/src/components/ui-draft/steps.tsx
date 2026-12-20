import { cn } from "~/lib/cn";

/** Where the reader is in a form with several pages. `current` counts from 1. */
function Steps({
  label,
  steps,
  current,
  className,
}: {
  label: string;
  steps: readonly string[];
  current: number;
  className?: string;
}) {
  return (
    <ol
      data-slot="steps"
      aria-label={label}
      className={cn(
        "grid auto-cols-fr grid-flow-col gap-2 sm:gap-3",
        className,
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index + 1 === current ? "step" : undefined}
          className="border-b-4 py-3 text-caption text-muted-foreground aria-[current=step]:border-primary aria-[current=step]:font-semibold aria-[current=step]:text-foreground sm:text-ui"
        >
          {index + 1}. {step}
          {index + 1 < current && <span className="sr-only">, done</span>}
        </li>
      ))}
    </ol>
  );
}

export { Steps };
