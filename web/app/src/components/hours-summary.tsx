import type { ReactNode } from "react";
import { Badge } from "~/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { HoursMeter } from "~/components/ui/hours-meter";

/** Involvement hours each project tier needs. Reviewers set the tier. */
const tiers = {
  beginner: { name: "Beginner", hours: 12 },
  intermediate: { name: "Intermediate", hours: 9 },
  advanced: { name: "Advanced", hours: 6 },
} as const;
export type Tier = keyof typeof tiers;

/** Hours that must come through UGA student organizations, as part of the total. */
const sroTarget = 3;

function Stat({
  label,
  value,
  unit,
  muted = false,
}: {
  label: string;
  value: number;
  unit: string;
  muted?: boolean;
}) {
  return (
    <div className="flex flex-col-reverse justify-end not-first:border-l not-first:pl-4 sm:not-first:pl-7.5">
      <dt className="text-ui text-muted-foreground">{label}</dt>
      <dd className="font-medium text-muted-foreground">
        <span className={muted ? "text-stat" : "text-stat text-foreground"}>
          {value}
        </span>{" "}
        {unit}
      </dd>
    </div>
  );
}

function progressNote(counted: number, tier: Tier): ReactNode {
  const { name, hours } = tiers[tier];
  return counted >= hours
    ? `${name} project · Total hours met.`
    : `${name} project · ${hours - counted} more hours needed.`;
}

/** Counted and pending involvement hours against the target for the project tier. */
export function HoursSummary({
  counted,
  pending,
  sro,
  tier,
}: {
  counted: number;
  pending: number;
  /** The part of `counted` that came through UGA student organizations. */
  sro: number;
  /** Leave out until reviewers set it. The target is then the highest one. */
  tier?: Tier;
}) {
  const target = tiers[tier ?? "beginner"].hours;
  return (
    <Card variant="outlined">
      <CardHeader>
        <CardTitle>Involvement hours</CardTitle>
        <Badge variant="secondary">
          {tier ? `${tiers[tier].name} tier` : "Tier pending"}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <dl className="flex gap-4 sm:gap-7.5">
            <Stat label="Counted" value={counted} unit={`/ ${target} h`} />
            <Stat label="Pending" value={pending} unit="h" muted />
          </dl>
          <HoursMeter counted={counted} pending={pending} target={target} />
          {tier ? (
            <p className="text-ui text-muted-foreground">
              {progressNote(counted, tier)}
            </p>
          ) : (
            <>
              <p className="text-ui text-muted-foreground">
                Aim for {target} hours until your project tier is set.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
                {Object.values(tiers).map(({ name, hours }) => (
                  <li key={name}>
                    {name} <b>{hours} h</b>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </CardContent>
      <CardContent>
        <div className="grid gap-4 border-t pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-1">
            <h3 className="text-ui font-semibold tracking-tight">
              UGA student organizations
            </h3>
            <b className="text-ui">
              {sro} / {sroTarget} h
            </b>
          </div>
          <HoursMeter className="h-2" counted={sro} target={sroTarget} />
          <p className="text-ui text-muted-foreground">
            These SRO hours are part of your counted total.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
