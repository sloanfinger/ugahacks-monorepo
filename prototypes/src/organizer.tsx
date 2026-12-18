import { useEffect, useId, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { Portrait } from "./portrait";
import type { roster } from "./events";

const quotes = [
  "My first demo crashed. My teammates still cheered.",
  "I collect the Byte stickers from every event.",
  "Ask me which room has the soldering irons.",
  "I came for the CADathon and stayed for the people.",
  "I can tell you exactly how many pizzas fit in a hatchback.",
  "My first pull request fixed a typo on this site.",
  "I always pack a spare HDMI cable.",
  "I draw Byte in the margins of my lecture notes.",
  "I met my roommate at a team formation session.",
  "My favorite part of Sunday is seeing the hardware demos.",
  "I built a robot that waters my basil.",
  "I still have the cardboard prototype from my first Makeathon.",
];
const networks = ["GitHub", "LinkedIn", "Instagram"];
type Member = ReturnType<typeof roster>[number]["members"][number];

export function OrganizerCard({
  member,
  team,
}: {
  member: Member;
  team: string;
}) {
  const { name, role, seed } = member;
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [network, setNetwork] = useState("");
  const [open, setOpen] = useState(false);
  const hover = useRef(false);
  const delay = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function cancelHover() {
    clearTimeout(delay.current);
    delay.current = undefined;
  }
  useEffect(() => cancelHover, []);

  useEffect(() => {
    const el = card.current;
    if (!open || !el) return;
    const view = el.ownerDocument.defaultView;
    const close = () => el.hidePopover();
    view?.addEventListener("resize", close);
    view?.addEventListener("scroll", close);
    return () => {
      view?.removeEventListener("resize", close);
      view?.removeEventListener("scroll", close);
    };
  }, [open]);

  function show() {
    const el = card.current;
    const button = trigger.current;
    if (!el || !button) return;
    const { clientWidth, clientHeight } = el.ownerDocument.documentElement;
    const rect = button.getBoundingClientRect();
    if (!el.matches(":popover-open")) el.showPopover();
    const x = rect.left + (rect.width - el.offsetWidth) / 2;
    const y = rect.top + (rect.height - el.offsetHeight) / 2;
    const picker = button.closest("#events")?.querySelector(".year-picker");
    const minY = Math.min(
      (picker?.getBoundingClientRect().bottom ?? 0) + 8,
      clientHeight - el.offsetHeight - 12,
    );
    el.style.left =
      Math.max(12, Math.min(x, clientWidth - el.offsetWidth - 12)) + "px";
    el.style.top =
      Math.max(12, minY, Math.min(y, clientHeight - el.offsetHeight - 12)) +
      "px";
  }

  return (
    <div
      className="organizer"
      onPointerLeave={() => {
        cancelHover();
        if (hover.current) card.current?.hidePopover();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          card.current?.hidePopover();
      }}
    >
      <button
        ref={trigger}
        className="person"
        aria-label={"About " + name + ", " + (role || team)}
        aria-controls={id}
        aria-expanded={open}
        aria-haspopup="dialog"
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            delay.current !== undefined ||
            card.current?.matches(":popover-open")
          )
            return;
          delay.current = setTimeout(() => {
            delay.current = undefined;
            hover.current = true;
            show();
          }, 280);
        }}
        onClick={() => {
          cancelHover();
          hover.current = false;
          show();
          card.current?.querySelector("button")?.focus({ preventScroll: true });
        }}
      >
        <span className="avatar">
          <Portrait seed={seed} />
          <span>
            <Plus size={15} />
          </span>
        </span>
        {name}
        {role && <small>{role}</small>}
      </button>
      <div
        popover="auto"
        ref={card}
        className="person-card"
        id={id}
        role="dialog"
        aria-label={name}
        onPointerDown={() => {
          hover.current = false;
        }}
        onToggle={(e) => {
          setOpen(e.newState === "open");
          if (e.newState === "closed") setNetwork("");
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            card.current?.hidePopover();
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        <button
          type="button"
          className="close-profile"
          aria-label="Close profile"
          onClick={() => {
            card.current?.hidePopover();
            trigger.current?.focus({ preventScroll: true });
          }}
        >
          <X size={20} />
        </button>
        <Portrait seed={seed} />
        <strong>{name}</strong>
        <small>{role || team}</small>
        <blockquote>"{quotes[seed % quotes.length]}"</blockquote>
        <div className="networks">
          {networks.map((label) => (
            <button
              key={label}
              aria-label={label}
              aria-pressed={label === network}
              onClick={() => setNetwork(network === label ? "" : label)}
            >
              <img
                src={"/social/" + label.toLowerCase() + ".svg"}
                alt=""
                width="21"
                height="21"
              />
            </button>
          ))}
        </div>
        <div role="status">
          {network
            ? network + " · @" + name.toLowerCase().replace(" ", "") + "demo"
            : "Sample social profiles"}
        </div>
      </div>
    </div>
  );
}
