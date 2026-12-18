import { cn } from "~/lib/cn";

/**
 * Counted hours in solid red, then pending hours in stripes. Screen readers
 * skip it, so always print the same numbers next to it.
 */
function HoursMeter({
  counted,
  pending = 0,
  target,
  className,
}: {
  counted: number;
  pending?: number;
  target: number;
  className?: string;
}) {
  const done = Math.min(counted / target, 1);
  const waiting = Math.min(pending / target, 1 - done);
  return (
    <div
      aria-hidden="true"
      data-slot="hours-meter"
      className={cn("flex h-3.25 overflow-hidden bg-meter-track", className)}
    >
      <span className="bg-primary" style={{ width: `${done * 100}%` }} />
      <span
        className="bg-[repeating-linear-gradient(125deg,transparent,transparent_4px,var(--muted)_4px,var(--muted)_7px)]"
        style={{ width: `${waiting * 100}%` }}
      />
    </div>
  );
}

export { HoursMeter };
