import type { LinkProps } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

/** A place to go. Build `link` with linkOptions(), so the route is type-checked. */
export type NavItem = { label: string; link: LinkProps };

export type IconNavItem = NavItem & { icon: LucideIcon };
