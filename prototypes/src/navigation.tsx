import { Link, useNavigate } from "@tanstack/react-router";
import {
  createContext,
  useContext,
  useState,
  useRef,
  type ComponentProps,
} from "react";
import { ArrowUpRight, ChevronDown, LayoutGrid, Menu, X } from "lucide-react";
import { Button } from "./components/ui/button";

export const designs = [
  {
    id: "a",
    name: "After Hours",
    description:
      "A split homepage and a dashboard with a check-in pass on the right.",
    colors: ["#101118", "#ff5466", "#f9f9fd"],
  },
  {
    id: "b",
    name: "Byte Club",
    description:
      "Bulldog Red, the original campus laptop and a grid of activity cards.",
    colors: ["#ba0c2f", "#101010", "#ffffff"],
  },
  {
    id: "e",
    name: "Keypress",
    description:
      "Side navigation, a red event poster and a task list beside your hours.",
    colors: ["#dc281f", "#181818", "#fafaf5"],
  },
  {
    id: "f",
    name: "Air Mail",
    description:
      "A postcard invitation, a personal check-in pass and a single column of activities.",
    colors: ["#263553", "#fff9e6", "#af2639"],
  },
  {
    id: "g",
    name: "Console",
    description:
      "An event archive beside registration and a board of activities grouped by status.",
    colors: ["#243de2", "#dcff67", "#101e47"],
  },
];
export const pages = {
  "": "Homepage",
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
export function Header() {
  const { page, pair } = useSite();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const internal = !["", "contact", "sign-in", "sign-up"].includes(page);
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
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Go page="">
          <Logo />
        </Go>
        {internal && (
          <Go page="dashboard" className="mybyte">
            MyByte
          </Go>
        )}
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
          {internal ? (
            <>
              <Go page="dashboard">Dashboard</Go>
              <Go page="el">EL progress</Go>
              <Go page="profile">Profile</Go>
              <Go page="sign-in">Sign out</Go>
            </>
          ) : (
            <>
              <Go page="" hash="about">
                About
              </Go>
              <Go page="" hash="events">
                Events
              </Go>
              <Go page="" hash="team">
                Team
              </Go>
              <Go page="contact">Contact</Go>
              <Go page="el">EL progress</Go>
            </>
          )}
        </nav>
        {!internal && (
          <Button asChild size="sm">
            <Go page="sign-in">
              MyByte <ArrowUpRight />
            </Go>
          </Button>
        )}
        {!pair && <Compare />}
      </div>
    </header>
  );
}
