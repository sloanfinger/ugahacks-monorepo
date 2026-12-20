import { CircleCheckIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent } from "~/components/ui/card";
import { PageHeading } from "./page";

/** Fills a page after a form goes through, such as registration. */
export function Confirmation({
  title,
  description,
  children,
}: {
  title: string;
  description: ReactNode;
  /** The next step, as a button, and any other links. */
  children: ReactNode;
}) {
  return (
    <Card>
      <CardContent>
        <div className="grid justify-items-center gap-6.5 py-6 text-center">
          <CircleCheckIcon aria-hidden="true" className="size-14" />
          <PageHeading className="mb-0">{title}</PageHeading>
          <div className="grid max-w-[46ch] gap-6 text-muted-foreground">
            {description}
          </div>
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
