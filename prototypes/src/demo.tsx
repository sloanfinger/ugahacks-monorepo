import { useWorkspace } from "./workspace";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Outlet } from "@tanstack/react-router";
import { academicYears } from "./events";
import type { Reflections } from "./progress";

const sample = {
  name: "Alex River",
  email: "alex@example.com",
  school: "University of Georgia",
  major: "Computer Science",
  year: "Second year",
};
export type Person = typeof sample;
type Registration = {
  person: Person;
  shirt: string;
  diet: string;
  experience: string;
};
function useDemo() {
  const [signedIn, setSignedIn] = useState(false);
  const [person, setPerson] = useState(sample);
  const [registration, register] = useState<Registration>();
  const [entries, save] = useState<Reflections>({
    reflection: "",
    revision: "",
  });
  return {
    workspace: useWorkspace(),
    signedIn,
    setSignedIn,
    person,
    setPerson,
    entries,
    save,
    registration,
    register,
  };
}
const Data = createContext<ReturnType<typeof useDemo> | null>(null);
export function Demo() {
  const state = useDemo();
  return (
    <Data.Provider value={state}>
      <Outlet />
    </Data.Provider>
  );
}
export function useData() {
  const data = useContext(Data);
  if (!data) throw Error("Missing demo provider");
  return data;
}

// Both previews share edits until the reviewer changes pages.
function usePageControls() {
  const { person, registration } = useData();
  return {
    calendar: useState(false),
    creditOnly: useState(false),
    month: useState("2027-01"),
    day: useState<string>(),
    partnerFilter: useState("All events"),
    partnerDetails: useState<string>(),
    step: useState(0),
    form: useState<Registration>(
      registration
        ? { ...registration, person }
        : { person, shirt: "M", diet: "", experience: "My first hackathon" },
    ),
    name: useState(person.name),
    profile: useState(person),
    saved: useState(false),

    tier: useState(""),
    action: useState(false),
    reflection: useState<string>(),
    academicYear: useState(academicYears.length - 1),
  };
}
const Controls = createContext<ReturnType<typeof usePageControls> | null>(null);
export function PageControls({ children }: { children: ReactNode }) {
  return (
    <Controls.Provider value={usePageControls()}>{children}</Controls.Provider>
  );
}
export function useControls() {
  const controls = useContext(Controls);
  if (!controls) throw Error("Missing page controls");
  return controls;
}
