import { useRef, type ReactNode } from "react";
import {
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PanelLeft,
  ScanLine,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { useData } from "./demo";
import { Go, isPortal, useGo, useSite } from "./navigation";
import { organizations } from "./workspace";
import { Button } from "./components/ui/button";

function Sidebar({ close }: { close?: () => void }) {
  const {
    workspace: { org, setOrg },
    setSignedIn,
  } = useData();
  const { page } = useSite();
  const go = useGo();
  const flagship = page === "attendees" || page === "scanner";
  const active = flagship ? "UGAHacks" : org;
  return (
    <nav
      aria-label="MyByte"
      className="workspace-nav"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close?.();
      }}
    >
      <div className="between">
        <strong>MyByte</strong>
        {close && (
          <Button
            size="icon"
            variant="ghost"
            aria-label="Close sidebar"
            onClick={close}
          >
            <X />
          </Button>
        )}
      </div>
      <Go page="dashboard">
        <LayoutDashboard />
        Dashboard
      </Go>
      <Go page="el">
        <GraduationCap />
        EL progress
      </Go>
      <Go page="profile">
        <UserRound />
        Profile
      </Go>
      <label>
        Organization
        <select
          value={active}
          onChange={(e) => {
            const next = organizations.find((name) => name === e.target.value);
            if (next) {
              setOrg(next);
              if (flagship) {
                close?.();
                go("manage");
              }
            }
          }}
        >
          {organizations.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <Go page="manage" onClick={() => setOrg(active)}>
        <CalendarDays />
        Manage events
      </Go>
      {active === "UGAHacks" && (
        <>
          <Go page="attendees" onClick={() => setOrg(active)}>
            <ClipboardList />
            Registrations
          </Go>
          <Go page="scanner" onClick={() => setOrg(active)}>
            <ScanLine />
            Check-in scanner
          </Go>
        </>
      )}
      <Go page="attendance" onClick={() => setOrg(active)}>
        <FileSpreadsheet />
        Attendance
      </Go>
      <Go page="reviews" onClick={() => setOrg(active)}>
        <BookOpenCheck />
        Reflections
      </Go>
      <Go page="permissions" onClick={() => setOrg(active)}>
        <ShieldCheck />
        Permissions
      </Go>
      <Go page="sign-in" onClick={() => setSignedIn(false)}>
        <LogOut />
        Sign out
      </Go>
    </nav>
  );
}
export function Portal({ children }: { children: ReactNode }) {
  const { theme, page } = useSite();
  const drawer = useRef<HTMLDialogElement>(null);
  const {
    workspace: { org },
  } = useData();
  if (
    !isPortal(page) ||
    (theme !== "n" &&
      !["manage", "reviews", "attendees", "permissions"].includes(page))
  )
    return children;
  return (
    <div className="portal">
      <aside className="rail">
        <Sidebar />
      </aside>
      <div className="rail-mobile">
        <Button
          variant="ghost"
          onClick={() => drawer.current?.showModal()}
          aria-haspopup="dialog"
        >
          <PanelLeft />
          MyByte navigation
        </Button>
        <span>
          {page === "attendees" || page === "scanner" ? "UGAHacks" : org}
        </span>
        <dialog
          aria-label="MyByte navigation"
          ref={drawer}
          onClick={(e) => {
            if (e.target === e.currentTarget) drawer.current?.close();
          }}
        >
          <Sidebar close={() => drawer.current?.close()} />
        </dialog>
      </div>
      {children}
    </div>
  );
}
