import { CalendarDaysIcon, PencilIcon } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { formatDate, formatTimeRange } from "~/lib/event-time";
import type { PartnerEvent } from "~/lib/partner-event";

/** An event on the organizer's Manage events page. */
export function ManagedEventCard({
  event,
  published,
  onEdit,
}: {
  event: PartnerEvent;
  published: boolean;
  onEdit: () => void;
}) {
  const [, ...cohosts] = event.hosts;
  return (
    <Card>
      <CardHeader>
        <div className="self-center">
          <Badge variant={published ? "success" : "secondary"}>
            {published ? "Published" : "Draft"}
          </Badge>
        </div>
        <CardTitle className="col-span-full row-start-2 mt-2">
          {event.title}
        </CardTitle>
        <CardAction className="row-span-1">
          <Button
            variant="outline"
            size="sm"
            aria-label={`Edit ${event.title}`}
            onClick={onEdit}
          >
            <PencilIcon aria-hidden="true" />
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 text-muted-foreground">
          <p className="flex gap-2.5">
            <CalendarDaysIcon
              aria-hidden="true"
              className="mt-1 size-4.25 shrink-0"
            />
            {/* No-break spaces keep a dot from starting a line. */}
            {[
              formatDate(event.starts),
              formatTimeRange(event.starts, event.ends),
              event.place,
            ].join("\u00a0· ")}
          </p>
          <p>
            {event.credit ? `${event.credit.hours} h EL` : "No EL credit"}
            {cohosts.length > 0 && ` · With ${cohosts.join(" + ")}`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
