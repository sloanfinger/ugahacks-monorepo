import { Link } from "@tanstack/react-router";
import { LogOutIcon, PanelLeftIcon, XIcon } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "~/components/ui/button";
import {
  NativeSelect,
  NativeSelectOption,
} from "~/components/ui/native-select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import { cn } from "~/lib/cn";
import type { IconNavItem } from "./nav-item";

const sidebarItem =
  "flex items-center gap-3 rounded-nav px-3.5 py-2.75 text-ui font-nav hover:bg-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-accent-foreground [&_svg]:size-4.75 [&_svg]:shrink-0 aria-[current=page]:[&_svg]:text-sidebar-icon";

function SidebarLink({ item }: { item: IconNavItem }) {
  return (
    <Link {...item.link} className={sidebarItem}>
      <item.icon aria-hidden="true" />
      {item.label}
    </Link>
  );
}

/** Links for one person, then links for the organization they are working in. */
export type MyByteNavigation = {
  personal: readonly IconNavItem[];
  onSignOut: () => void;
  /** Leave out for students who don't run an organization. */
  workspace?: {
    organizations: readonly string[];
    current: string;
    onChange: (organization: string) => void;
    links: readonly IconNavItem[];
  };
};

function Sidebar({ personal, workspace, onSignOut }: MyByteNavigation) {
  const selectId = useId();
  return (
    <nav
      aria-label="MyByte"
      className="flex flex-col gap-1 text-sidebar-foreground"
    >
      {personal.map((item) => (
        <SidebarLink key={item.label} item={item} />
      ))}
      {workspace && (
        <>
          <div className="mt-4 grid gap-2.5 border-t px-1 pt-5.5 pb-2">
            <label
              htmlFor={selectId}
              className="w-fit text-sm text-muted-foreground"
            >
              Organization
            </label>
            <NativeSelect
              id={selectId}
              size="sm"
              className="w-full"
              value={workspace.current}
              onChange={(event) => workspace.onChange(event.target.value)}
            >
              {workspace.organizations.map((name) => (
                <NativeSelectOption key={name}>{name}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          {workspace.links.map((item) => (
            <SidebarLink key={item.label} item={item} />
          ))}
        </>
      )}
      <button
        type="button"
        className={cn(sidebarItem, "mt-6")}
        onClick={onSignOut}
      >
        <LogOutIcon aria-hidden="true" />
        Sign out
      </button>
    </nav>
  );
}

// The same width as --breakpoint-lg in app.css.
const sidebarShows = "(min-width: 66.3125rem)";

/** A sidebar beside the page at lg, and a drawer below it. Goes under SiteHeader. */
export function MyByteLayout({
  navigation,
  children,
}: {
  navigation: MyByteNavigation;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const sidebar = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia(sidebarShows);
    const close = () => setOpen(false);
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, [open]);
  return (
    <div className="mx-auto max-w-405 lg:grid lg:min-h-[calc(100dvh-91px)] lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside ref={sidebar} className="hidden border-r bg-sidebar lg:block">
        <div className="sticky top-0 max-h-dvh overflow-y-auto px-4 py-7">
          <p className="mx-3 mb-4 font-heading text-wordmark">MyByte</p>
          <Sidebar {...navigation} />
        </div>
      </aside>
      <div className="flex items-center justify-between gap-2 border-b bg-sidebar px-[5%] py-1.5 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="link" size="inline" className="min-h-11">
              <PanelLeftIcon aria-hidden="true" />
              MyByte navigation
            </Button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              if (!window.matchMedia(sidebarShows).matches) return;
              // The button that opened the drawer is hidden now.
              event.preventDefault();
              sidebar.current
                ?.querySelector<HTMLAnchorElement>("a[aria-current=page]")
                ?.focus();
            }}
            onClick={(event) => {
              // A link in the drawer changes the page, so the drawer closes.
              if (event.target instanceof Element && event.target.closest("a"))
                setOpen(false);
            }}
          >
            <div className="px-4 pt-3.5 pb-7">
              <div className="mx-3 mb-1.5 flex items-center justify-between">
                <SheetTitle>MyByte</SheetTitle>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" aria-label="Close">
                    <XIcon />
                  </Button>
                </SheetClose>
              </div>
              <Sidebar
                {...navigation}
                onSignOut={() => {
                  setOpen(false);
                  navigation.onSignOut();
                }}
              />
            </div>
          </SheetContent>
        </Sheet>
        {navigation.workspace && (
          <span className="text-right text-caption text-muted-foreground">
            {navigation.workspace.current}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
