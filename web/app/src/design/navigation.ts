import { linkOptions } from "@tanstack/react-router";
import {
  CalendarDaysIcon,
  GraduationCapIcon,
  LayoutDashboardIcon,
  UserRoundIcon,
} from "lucide-react";
import type { IconNavItem, NavItem } from "~/components/nav-item";
import type { FooterGroup } from "~/components/site-footer";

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

export const headerLinks: NavItem[] = [
  { label: "Dashboard", link: example("dashboard") },
  { label: "EL progress", link: example("el") },
];

export const footerGroups: FooterGroup[] = [
  { title: "Example pages", links: [...personalLinks, ...workspaceLinks] },
];
