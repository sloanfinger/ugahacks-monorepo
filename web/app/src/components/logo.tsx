import byte from "~/assets/byte-12.webp";
import { cn } from "~/lib/cn";

/** Detective Byte and the name. Change the artwork here for a new event. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-lg leading-none font-extrabold tracking-[-0.048em] whitespace-nowrap sm:text-[1.375rem]",
        className,
      )}
    >
      <img
        src={byte}
        alt=""
        width={39}
        height={39}
        className="w-7.5 sm:w-9.75"
      />
      UGAHacks
    </span>
  );
}
