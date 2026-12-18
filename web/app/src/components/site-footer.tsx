import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import type { NavItem } from "./nav-item";

export type FooterGroup = { title: string; links: readonly NavItem[] };

export function SiteFooter({ groups }: { groups: readonly FooterGroup[] }) {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-wrap items-start justify-between gap-10 py-[clamp(3rem,6vw,5.375rem)]">
        <Link to="/" className="w-full rounded-sm md:w-auto">
          <Logo />
        </Link>
        {groups.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="grid min-w-[15%] gap-3.5"
          >
            <p className="font-semibold" aria-hidden="true">
              {group.title}
            </p>
            {group.links.map(({ label, link }) => (
              <Link
                key={label}
                // Otherwise every link to a section of this page would look current.
                activeOptions={{ includeHash: link.hash !== undefined }}
                {...link}
                className="w-fit text-sm text-muted-foreground underline-offset-5 hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </footer>
  );
}
