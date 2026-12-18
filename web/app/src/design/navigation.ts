import { linkOptions } from "@tanstack/react-router";
import {
  CalendarDaysIcon,
  GraduationCapIcon,
  LayoutDashboardIcon,
  UserRoundIcon,
} from "lucide-react";
import type { IconNavItem, NavItem } from "~/components/nav-item";
import type { FooterGroup } from "~/components/site-footer";

export const sections = [
  { id: "color", title: "Color" },
  { id: "type", title: "Type" },
  { id: "space", title: "Space and corners" },
  { id: "controls", title: "Controls" },
  { id: "panels", title: "Panels and status" },
] as const;

export const headerLinks: NavItem[] = sections.map(({ id, title }) => ({
  label: title,
  link: linkOptions({ to: "/design", hash: id }),
}));

const example = (page: ExamplePage) =>
  linkOptions({ to: "/design/mybyte/$page", params: { page } });

export const examplePages = {
  dashboard: "Dashboard",
  el: "EL progress",
  profile: "Profile",
  manage: "Manage events",
} as const;
export type ExamplePage = keyof typeof examplePages;
export function isExamplePage(page: string): page is ExamplePage {
  return Object.hasOwn(examplePages, page);
}

export const personalLinks: IconNavItem[] = [
  { label: "Dashboard", icon: LayoutDashboardIcon, link: example("dashboard") },
  { label: "EL progress", icon: GraduationCapIcon, link: example("el") },
  { label: "Profile", icon: UserRoundIcon, link: example("profile") },
];
export const workspaceLinks: IconNavItem[] = [
  { label: "Manage events", icon: CalendarDaysIcon, link: example("manage") },
];

export const footerGroups: FooterGroup[] = [
  { title: "Reference", links: headerLinks },
  {
    title: "Example",
    links: [{ label: "MyByte dashboard", link: example("dashboard") }],
  },
];
