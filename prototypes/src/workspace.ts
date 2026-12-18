import { useState } from "react";
import {
  CircuitBoard,
  PenTool,
  Wrench,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export const organizations = ["Robotics Club", "UGAHacks"] as const;
export type Organization = (typeof organizations)[number];
export type Program = {
  id: string;
  title: string;
  owner: string;
  cohost: string;
  date: string;
  time: string;
  duration: number;
  place: string;
  description: string;
  hours: number;
  justification: string;
  published: boolean;
  community?: boolean;
  icon?: LucideIcon;
};
export const blankProgram: Program = {
  id: "",
  title: "",
  owner: "",
  cohost: "",
  date: "2027-01-31",
  time: "17:00",
  duration: 2,
  place: "",
  description: "",
  hours: 0,
  justification: "",
  published: false,
};
const samples: Program[] = [
  {
    ...blankProgram,
    id: "sensor",
    title: "Build a light sensor",
    owner: "Robotics Club",
    cohost: "Open Lab",
    date: "2027-01-23",
    time: "14:00",
    duration: 1.5,
    place: "Driftmier Engineering Center",
    description:
      "Wire a sensor to a microcontroller and program an LED to turn on when the room gets dark. The hosts provide kits for pairs. Bring a laptop.",
    hours: 1.5,
    justification: "Students build and test a circuit in pairs.",
    published: true,
    icon: CircuitBoard,
  },
  {
    ...blankProgram,
    id: "portfolio",
    title: "Portfolio feedback night",
    owner: "Design Club",
    date: "2027-01-25",
    time: "18:00",
    duration: 1,
    place: "Miller Learning Center",
    description:
      "Bring one project, even if it is still a sketch. Trade feedback with another student and revise the way you explain your design decisions.",
    published: true,
    icon: PenTool,
  },
  {
    ...blankProgram,
    id: "repair",
    title: "Repair café",
    owner: "Athens Makers",
    community: true,
    date: "2027-01-28",
    place: "Athens Community Workshop",
    description:
      "Bring a small broken item or join a repair in progress. Volunteers will help you diagnose common faults and practice using a multimeter.",
    hours: 2,
    published: true,
    icon: Wrench,
  },
  {
    ...blankProgram,
    id: "git",
    title: "Your first pull request",
    owner: "Code Collective",
    community: true,
    date: "2027-01-30",
    time: "11:00",
    duration: 1.25,
    place: "Online",
    description:
      "Practice reviewing a change and submitting a patch in a sample repository. Install Git before the workshop.",
    hours: 1.25,
    published: true,
    icon: Terminal,
  },
  {
    ...blankProgram,
    id: "demo",
    title: "Practice your project demo",
    owner: "UGAHacks",
    date: "2027-02-01",
    place: "Miller Learning Center",
    description:
      "Bring a project and rehearse your two-minute demo with a mentor.",
  },
];
export function localDate(value: string) {
  return new Date(value + "T12:00:00");
}
export function eventTime({ time, duration }: Program) {
  const start = new Date("2000-01-01T" + time + "Z");
  const end = new Date(start.getTime() + duration * 3600000);
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    hour: "numeric",
    minute: "2-digit",
  });
  return (
    clock.format(start) +
    " to " +
    clock.format(end) +
    (end.getUTCDate() > 1 ? " next day" : "")
  );
}
export const privileges = [
  "Manage events",
  "Record attendance",
  "Review reflections",
  "Export rosters",
];
export type Member = { email: string; org: Organization; access: string[] };
export function useWorkspace() {
  const [org, setOrg] = useState<Organization>("Robotics Club");
  const [programs, setPrograms] = useState(samples);
  const [members, setMembers] = useState<Member[]>([
    {
      email: "jules@example.com",
      org: "Robotics Club",
      access: privileges.slice(0, 2),
    },
    { email: "cam@example.com", org: "UGAHacks", access: privileges.slice(1) },
  ]);
  const [imports, setImports] = useState<string[]>([]);
  const [checkedIn, setCheckedIn] = useState(false);
  const [decisions, setDecisions] = useState<
    Record<string, { status: string; note: string }>
  >({});
  return {
    org,
    setOrg,
    programs,
    setPrograms,
    members,
    setMembers,
    imports,
    setImports,
    checkedIn,
    setCheckedIn,
    decisions,
    setDecisions,
  };
}
