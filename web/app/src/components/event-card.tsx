import type { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

/** A flagship event on the public Events page. */
export function EventCard({
  art,
  name,
  when,
  description,
  children,
}: {
  /** The event's banner. Give an image an empty alt, since the name is below. */
  art: ReactNode;
  name: string;
  /** The dates and the place. */
  when: string;
  description: string;
  /** The button or link to the event. */
  children: ReactNode;
}) {
  return (
    <Card className="h-full overflow-hidden">
      <div className="-mt-panel aspect-[2.75] overflow-hidden border-b [&>img]:size-full [&>img]:object-cover">
        {art}
      </div>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <p className="mt-1.5 text-ui font-medium">{when}</p>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter className="mt-auto">{children}</CardFooter>
    </Card>
  );
}
