import { Link, type LinkProps } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  CheckIcon,
  Clock3Icon,
  LayersIcon,
  PencilLineIcon,
  RotateCcwIcon,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader } from "~/components/ui/card";
import { easternDay, formatMonthName, isoDay } from "~/lib/event-time";

/** Where an activity stands. `link` opens the reflection for it. */
export type ActivityStatus =
  | { kind: "counted"; hours: number }
  | { kind: "pending"; hours: number; link?: LinkProps }
  | { kind: "reflection"; hours: number; link: LinkProps }
  | { kind: "revision"; hours: number; link: LinkProps }
  /** Part of it overlaps another event, so reviewers hold those hours. */
  | { kind: "overlap"; counted: number; held: number };

export type Activity = {
  name: string;
  date: Date;
  hosts: readonly [string, ...string[]];
  /** Counts toward the UGA student organization hours. */
  sro: boolean;
  status: ActivityStatus;
};

type Summary = {
  label: string;
  icon: LucideIcon;
  variant: ComponentProps<typeof Badge>["variant"];
  counted: number;
  pending: number;
  action?: { label: string; link: LinkProps };
};

function summarize(status: ActivityStatus): Summary {
  switch (status.kind) {
    case "counted":
      return {
        label: "Verified and counted",
        icon: CheckIcon,
        variant: "success",
        counted: status.hours,
        pending: 0,
      };
    case "pending":
      return {
        label: "Pending review",
        icon: Clock3Icon,
        variant: "secondary",
        counted: 0,
        pending: status.hours,
        action: status.link && { label: "Edit", link: status.link },
      };
    case "reflection":
      return {
        label: "Needs a reflection",
        icon: PencilLineIcon,
        variant: "default",
        counted: 0,
        pending: status.hours,
        action: { label: "Write", link: status.link },
      };
    case "revision":
      return {
        label: "Revision requested",
        icon: RotateCcwIcon,
        variant: "default",
        counted: 0,
        pending: status.hours,
        action: { label: "Revise", link: status.link },
      };
    case "overlap":
      return {
        label: "Overlap hold",
        icon: LayersIcon,
        variant: "warning",
        counted: status.counted,
        pending: status.held,
      };
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

/** One activity on the EL progress page. `children` is a note about its status. */
export function ActivityCard({
  activity,
  children,
}: {
  activity: Activity;
  children?: ReactNode;
}) {
  const { name, date, hosts, sro } = activity;
  const day = easternDay(date);
  const status = summarize(activity.status);
  return (
    <Card size="sm">
      <CardHeader>
        <h3 className="text-subtitle">{name}</h3>
        <p className="text-ui text-muted-foreground">
          <time dateTime={isoDay(day)}>
            {formatMonthName(date)} {day.day}
          </time>{" "}
          · {hosts.join(" + ")}
          {sro && " · SRO"}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex items-center justify-between gap-3">
            <Badge variant={status.variant}>
              <status.icon aria-hidden="true" />
              {status.label}
            </Badge>
            {status.action && (
              <Button asChild variant="link" size="inline">
                <Link {...status.action.link}>
                  <span>
                    {status.action.label}
                    <span className="sr-only"> your reflection for {name}</span>
                  </span>
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
          <p className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
            {status.counted > 0 && <span>{status.counted} h counted</span>}
            {status.pending > 0 && <span>{status.pending} h pending</span>}
          </p>
          {children && (
            <div className="border-l-2 border-input pl-4 text-ui text-muted-foreground">
              {children}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
