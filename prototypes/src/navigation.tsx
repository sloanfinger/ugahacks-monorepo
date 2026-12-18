import { Link, useNavigate } from "@tanstack/react-router";
import {
  createContext,
  useContext,
  useState,
  useRef,
  type ComponentProps,
} from "react";
import { ArrowUpRight, ChevronDown, LayoutGrid, Menu, X } from "lucide-react";
import { useData } from "./demo";
import { Button } from "./components/ui/button";

export const designs = [
  {
    id: "a",
    name: "After Hours",
    description:
      "The reference layout with the campus laptop and plain charcoal panels.",
  },
  {
    id: "b",
    name: "Byte Club",
    description: "Floating keycaps, pixel stars and segmented progress bars.",
  },
  {
    id: "k",
    name: "Campus Press",
    description:
      "A newspaper front page with detective Byte and a three-column dashboard.",
  },
  {
    id: "l",
    name: "Byte Arcade",
    description: "A game menu, pixel art and a score display for EL hours.",
  },
  {
    id: "m",
    name: "Open Studio",
    description:
      "A dotted canvas, illustrator Byte and a board of activity cards.",
  },
  {
    id: "n",
    name: "Shared Studio",
    description:
      "Four collaborators type, draw and arrange the original Byte artwork.",
  },
];
export const pages = {
  "": "Homepage",
  events: "Events",
  "el-credit": "EL credit",
  contact: "Contact",
  "sign-in": "Sign in",
  "sign-up": "Sign up",
  dashboard: "Dashboard",
  register: "Registration",
  confirmation: "Confirmation",
  profile: "Profile",
  el: "EL progress",
  reflection: "Write reflection",
  revision: "Edit reflection",
  manage: "Manage events",
  permissions: "Permissions",
  reviews: "Review reflections",
  attendees: "Registrations",
  attendance: "Attendance preview",
  scanner: "Check-in scanner",
};
export type Page = keyof typeof pages;
export function isPage(key: string): key is Page {
  return Object.hasOwn(pages, key);
}
export type Pair = { left: string; right: string; phone?: boolean };
export type SiteView = { theme: string; page: Page; pair?: Pair };
export const Site = createContext<SiteView>({
  theme: "a",
  page: "",
});
export const useSite = () => useContext(Site);
export const route = "/$theme/$";
export const params = (theme: string, page: Page) => ({ theme, _splat: page });
export function useGo() {
  const { theme, pair } = useSite();
  const navigate = useNavigate();
  return (page: Page) =>
    pair
      ? navigate({ to: "/compare", search: { ...pair, page } })
      : navigate({ to: route, params: params(theme, page) });
}
export function Go({
  page,
  children,
  hash,
  ...props
}: { page: Page; hash?: string } & Omit<ComponentProps<"a">, "href">) {
  const { theme, pair } = useSite();
  if (pair)
    return (
      <Link to="/compare" search={{ ...pair, page }} hash={hash} {...props}>
        {children}
      </Link>
    );
  return (
    <Link to={route} params={params(theme, page)} hash={hash} {...props}>
      {children}
    </Link>
  );
}
export function Logo() {
  return (
    <span className="logo">
      <img src="/byte-12.png" alt="" />
      UGAHacks
    </span>
  );
}
export function PageSelect({
  page,
  change,
}: {
  page: Page;
  change: (page: Page) => void;
}) {
  return (
    <div className="page-select">
      <select
        aria-label="Page"
        value={page}
        onChange={(e) => {
          if (isPage(e.target.value)) change(e.target.value);
        }}
      >
        {Object.entries(pages).map(([key, name]) => (
          <option key={key} value={key}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown size={16} />
    </div>
  );
}
export function Compare() {
  const { theme, page } = useSite();
  const go = useGo();
  return (
    <details
      className="compare"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Compare designs">
        <LayoutGrid size={18} />
        {theme.toUpperCase()}
      </summary>
      <div>
        <PageSelect page={page} change={go} />
        {designs.map((d) => (
          <Link key={d.id} to={route} params={params(d.id, page)}>
            {d.id.toUpperCase()} · {d.name}
          </Link>
        ))}
        {window.top === window.self && (
          <Link to="/">
            All directions <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </details>
  );
}
export function isPortal(page: Page) {
  return !["", "events", "el-credit", "contact", "sign-in", "sign-up"].includes(
    page,
  );
}
export function Header() {
  const { page, pair, theme } = useSite();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const internal = isPortal(page);
  const studio = theme === "n";
  const { signedIn, setSignedIn } = useData();
  const studentLinks = (
    <>
      <Go page="dashboard">Dashboard</Go>
      <Go page="el">EL progress</Go>
      <Go page="profile">Profile</Go>
      <Go page="sign-in" onClick={() => setSignedIn(false)}>
        Sign out
      </Go>
    </>
  );
  return (
    <header
      className={"site-header" + (page === "" ? " front" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (
          !menuButton.current?.contains(e.relatedTarget) &&
          !e.currentTarget.querySelector("#menu")?.contains(e.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Go page="">
          <Logo />
        </Go>
        <Button
          ref={menuButton}
          className="menu"
          size="icon"
          variant="ghost"
          aria-expanded={open}
          aria-label="Menu"
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
        <nav
          className={open ? "expanded" : ""}
          onClick={() => setOpen(false)}
          aria-label="Main"
          id="menu"
        >
          {internal && !studio ? (
            studentLinks
          ) : (
            <>
              <Go page="" hash="about">
                About
              </Go>
              {studio ? (
                <>
                  <Go page="events">Events</Go>
                  <Go page="" hash="events">
                    Organizers
                  </Go>
                  <Go page="el-credit">EL credit</Go>
                </>
              ) : (
                <>
                  <Go page="" hash="events">
                    Events
                  </Go>
                  <Go page="" hash="team">
                    Team
                  </Go>
                </>
              )}
              {studio ? (
                <Go page="" hash="sponsors">
                  Sponsors
                </Go>
              ) : (
                <Go page="contact">Contact</Go>
              )}
              {!studio && <Go page="el">EL progress</Go>}
            </>
          )}
        </nav>
        {(!internal || studio) && (
          <Button asChild size="sm">
            <Go
              page={studio && (internal || signedIn) ? "dashboard" : "sign-in"}
            >
              MyByte <ArrowUpRight />
            </Go>
          </Button>
        )}
        {!pair && <Compare />}
        {page === "" && (
          <a
            className="mlh"
            href="https://mlh.io/na"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/mlh-trust-badge-2027-white.svg"
              alt="Major League Hacking official 2027 season"
              width="393"
              height="688"
            />
          </a>
        )}
      </div>
    </header>
  );
}
