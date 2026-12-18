import { Link } from "@tanstack/react-router";
import { MenuIcon, XIcon } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/cn";
import { Logo } from "./logo";
import type { NavItem } from "./nav-item";

/**
 * The header on every page, public and MyByte. Below md the links fold into a
 * menu, and `action` stays in the bar.
 */
export function SiteHeader({
  links,
  action,
}: {
  links: readonly NavItem[];
  action?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="relative z-10 border-b bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a
        href="#content"
        className="absolute top-1 left-[5%] z-10 -translate-y-[200%] rounded-md bg-card px-4 py-2 font-medium focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex min-h-19.5 items-center gap-3 min-[971px]:min-h-22.5 sm:gap-5.5">
        <Link to="/" className="mr-auto rounded-sm">
          <Logo />
        </Link>
        {/* Last in the bar, but before the links here, so Tab moves into the open menu. */}
        <Button
          ref={menuButton}
          variant="ghost"
          size="icon"
          className="order-last md:hidden [&_svg]:size-5.25"
          aria-label="Menu"
          aria-controls="site-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon /> : <MenuIcon />}
        </Button>
        <nav
          id="site-menu"
          aria-label="Main"
          onClick={() => setOpen(false)}
          className={cn(
            "md:flex md:items-center md:gap-[clamp(1.0625rem,2vw,2rem)]",
            open
              ? "absolute inset-x-0 top-full grid border-y bg-card px-[5%] pt-2 pb-4 shadow-lg md:static md:border-0 md:bg-transparent md:p-0 md:shadow-none"
              : "hidden",
          )}
        >
          {links.map(({ label, link }) => (
            <Link
              key={label}
              // Otherwise every link to a section of this page would look current.
              activeOptions={{ includeHash: link.hash !== undefined }}
              {...link}
              className="rounded-xs py-3 font-medium whitespace-nowrap underline-offset-[6px] hover:underline aria-[current=page]:underline aria-[current=page]:decoration-primary aria-[current=page]:decoration-3 md:py-0 md:text-sm"
            >
              {label}
            </Link>
          ))}
        </nav>
        {action}
      </div>
    </header>
  );
}
