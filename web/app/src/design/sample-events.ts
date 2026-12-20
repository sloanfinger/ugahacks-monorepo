import {
  CircuitBoardIcon,
  PenToolIcon,
  SquareTerminalIcon,
  WrenchIcon,
} from "lucide-react";
import type { PartnerEvent } from "~/lib/partner-event";

// Made-up events for the stories.
export const lightSensor: PartnerEvent = {
  title: "Build a light sensor",
  hosts: ["Robotics Club", "Open Lab"],
  starts: new Date("2027-01-23T14:00:00-05:00"),
  ends: new Date("2027-01-23T15:30:00-05:00"),
  place: "Driftmier Engineering Center",
  description:
    "Wire a photoresistor to a microcontroller and log what it reads. Bring a laptop. The club has parts for everyone.",
  credit: { hours: 1.5, sro: true },
  icon: CircuitBoardIcon,
};

export const portfolioNight: PartnerEvent = {
  title: "Portfolio feedback night",
  hosts: ["Design Club"],
  starts: new Date("2027-01-25T18:00:00-05:00"),
  ends: new Date("2027-01-25T19:00:00-05:00"),
  place: "Miller Learning Center",
  description: "Bring one project and leave with notes from two designers.",
  credit: null,
  icon: PenToolIcon,
};

export const repairCafe: PartnerEvent = {
  title: "Repair café",
  hosts: ["Athens Makers"],
  starts: new Date("2027-01-28T17:00:00-05:00"),
  ends: new Date("2027-01-28T19:00:00-05:00"),
  place: "Athens Community Workshop",
  description: "Fix something you own with help from local makers.",
  credit: { hours: 2, sro: false },
  icon: WrenchIcon,
};

export const firstPullRequest: PartnerEvent = {
  title: "Your first pull request",
  hosts: ["Code Collective"],
  starts: new Date("2027-01-30T11:00:00-05:00"),
  ends: new Date("2027-01-30T12:15:00-05:00"),
  place: "Online",
  description: "Pick a starter issue and open a pull request before you leave.",
  credit: { hours: 1.25, sro: false },
  icon: SquareTerminalIcon,
};

export const sampleEvents: readonly PartnerEvent[] = [
  lightSensor,
  portfolioNight,
  repairCafe,
  firstPullRequest,
];
