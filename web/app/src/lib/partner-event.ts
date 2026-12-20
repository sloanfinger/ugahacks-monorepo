import type { LucideIcon } from "lucide-react";

/** Experiential learning (EL) credit for attending an event. */
export type Credit = {
  hours: number;
  /** Hosted by a UGA student organization, which EL calls an SRO. */
  sro: boolean;
};

/** An event that a club, a community group or UGAHacks hosts. */
export type PartnerEvent = {
  title: string;
  /** The first host manages the event. The rest are co-hosts. */
  hosts: readonly [string, ...string[]];
  starts: Date;
  ends: Date;
  place: string;
  description: string;
  credit: Credit | null;
  icon?: LucideIcon;
};
