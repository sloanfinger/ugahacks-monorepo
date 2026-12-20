import {
  CalendarDaysIcon,
  ChevronDownIcon,
  Clock3Icon,
  MapPinIcon,
} from "lucide-react";
import { Collapsible } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "~/lib/cn";
import {
  easternDay,
  formatMonthName,
  formatTimeRange,
  isoDay,
} from "~/lib/event-time";
import type { PartnerEvent } from "~/lib/partner-event";
import { CreditBadge } from "./credit-badge";

/** Holds EventListing rows. */
export function EventList({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("border-b", className)} {...props} />;
}

/**
 * One event in the list. Selecting anywhere on the row shows its description,
 * and `children` under that, such as a link to the EL guide.
 */
export function EventListing({
  event,
  defaultOpen,
  children,
}: {
  event: PartnerEvent;
  defaultOpen?: boolean;
  children?: ReactNode;
}) {
  const day = easternDay(event.starts);
  const Icon = event.icon ?? CalendarDaysIcon;
  return (
    <Collapsible.Root asChild defaultOpen={defaultOpen}>
      <li className="group/listing border-t">
        <div className="relative grid grid-cols-[2.875rem_minmax(0,1fr)_auto] items-start gap-4 py-7 md:grid-cols-[3.5rem_3.375rem_minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center md:gap-8 md:py-8.5">
          <time
            dateTime={isoDay(day)}
            className="text-center text-sm tracking-wider text-muted-foreground uppercase"
          >
            {formatMonthName(event.starts)}{" "}
            <b className="block text-3xl font-bold tracking-tight text-foreground">
              {day.day}
            </b>{" "}
            {day.year}
          </time>
          <span
            aria-hidden="true"
            className="hidden size-13.5 -rotate-7 place-items-center rounded-full bg-event-red text-event-red-foreground group-even/listing:rotate-7 group-even/listing:bg-event-blue group-even/listing:text-event-blue-foreground md:grid"
          >
            <Icon />
          </span>
          <div className="grid justify-items-start gap-2">
            <h3 className="font-heading text-xl leading-tight font-extrabold tracking-tight md:text-2xl">
              {/* The button covers the whole row, but only the title names it. */}
              <Collapsible.Trigger className="text-left decoration-2 underline-offset-5 group-hover/listing:underline after:absolute after:inset-0">
                {event.title}
              </Collapsible.Trigger>
            </h3>
            <p className="text-ui text-muted-foreground md:text-base">
              {event.hosts.join(" + ")}
            </p>
            <div className="mt-1 flex">
              <CreditBadge credit={event.credit} />
            </div>
          </div>
          <div className="col-span-2 col-start-2 grid gap-1.5 text-sm text-muted-foreground md:col-auto md:text-base [&_p]:flex [&_p]:items-center [&_p]:gap-2.5 [&_svg]:size-4.25 [&_svg]:shrink-0">
            <p>
              <Clock3Icon aria-hidden="true" />
              {formatTimeRange(event.starts, event.ends)}
            </p>
            <p>
              <MapPinIcon aria-hidden="true" />
              {event.place}
            </p>
          </div>
          <ChevronDownIcon
            aria-hidden="true"
            className="col-start-3 row-start-1 transition-transform group-data-[state=open]/listing:rotate-180 md:col-auto md:row-auto"
          />
        </div>
        <Collapsible.Content className="ml-15.5 grid max-w-prose justify-items-start gap-3.5 pb-7 md:ml-43.5 md:pb-9">
          <p className="leading-relaxed text-muted-foreground">
            {event.description}
          </p>
          {children}
        </Collapsible.Content>
      </li>
    </Collapsible.Root>
  );
}
