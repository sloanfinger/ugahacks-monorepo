import { CalendarDaysIcon, MapPinIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent } from "~/components/ui/card";

/**
 * The next flagship event, at the top of the dashboard. `children` is one
 * inverted Button. `art` is the event's Byte, which is decoration.
 */
export function FlagshipCard({
  status,
  name,
  dates,
  place,
  art,
  children,
}: {
  /** Where this student stands, such as "Registration open" or "Registered". */
  status: string;
  name: string;
  dates: string;
  place: string;
  art: string;
  children: ReactNode;
}) {
  return (
    <Card variant="brand" className="justify-center overflow-hidden">
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          <div className="grid justify-items-start gap-3.5">
            <p className="text-ui font-medium">{status}</p>
            <h2 className="font-heading text-section">{name}</h2>
            <p className="flex items-center gap-2">
              <CalendarDaysIcon aria-hidden="true" className="size-4.25" />
              {dates}
            </p>
            <p className="flex items-center gap-2">
              <MapPinIcon aria-hidden="true" className="size-4.25" />
              {place}
            </p>
            <div className="mt-3">{children}</div>
          </div>
          <img
            src={art}
            alt=""
            className="hidden w-1/4 max-w-55 rotate-10 min-[390px]:block sm:w-1/3"
          />
        </div>
      </CardContent>
    </Card>
  );
}
