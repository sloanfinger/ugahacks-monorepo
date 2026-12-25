import { useLayoutEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";
import { useControls } from "./demo";
import { Button } from "./components/ui/button";
import { OrganizerCard } from "./organizer";
import { Portrait } from "./portrait";
import { Go, useSite } from "./navigation";
import { academicYears, events, roster, venue } from "./events";

type ArchiveEvent = (typeof events)[number];

function EventMark({ event }: { event: ArchiveEvent }) {
  if (event.mark === "byte2") return <b>II</b>;
  const src =
    event.mark === "byte12"
      ? "/byte-12.png"
      : "/archive/" + event.mark + ".webp";
  return <img className={event.mark} src={src} alt="" />;
}

export function EventArt({ profile }: { profile: ArchiveEvent }) {
  return (
    <div className={"event-art " + profile.id}>
      <img src={"/archive/" + profile.id + ".webp"} alt={profile.name} />
      {profile.id === "cadathon" && (
        <div className="race-logo" aria-hidden="true">
          <EventMark event={profile} />
          <div>
            <span>UGA</span>HACKS
            <img src="/archive/cd-flag.png" alt="" />
          </div>
          <b>Drive Design Forward</b>
        </div>
      )}
    </div>
  );
}
function Marks({ profiles }: { profiles: ArchiveEvent[] }) {
  return (
    <span className="year-marks" aria-hidden="true">
      {profiles.map((event) => (
        <span className="event-mark" key={event.id}>
          <EventMark event={event} />
        </span>
      ))}
    </span>
  );
}

export function ArchiveLinks({ event }: { event: ArchiveEvent }) {
  if (!("archive" in event)) return null;
  return (
    <div className="archive-links">
      <a href={event.archive} target="_blank" rel="noopener noreferrer">
        Event site <span className="sr-only">for {event.name}</span>
        <ArrowUpRight size={16} />
      </a>
      {"recap" in event && (
        <a href={event.recap} target="_blank" rel="noopener noreferrer">
          {event.id === "hacks11" ? "UGAHacks 11 Wrapped" : "Recap PDF"}
          {event.id !== "hacks11" && (
            <span className="sr-only">for {event.name}</span>
          )}
          <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}

const years = academicYears.map((year, index) => ({
  ...year,
  index,
  range: year.label.replace("/", "–"),
}));
const newestFirst = years.slice().reverse();

function Timeline({ unified }: { unified: boolean }) {
  const [index, chooseYear] = useControls().academicYear;
  const track = useRef<HTMLDivElement>(null);
  const scrollTarget = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const row = track.current;
    const current = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!unified || !row || !current) return;
    const reveal = () => {
      if (
        current.offsetLeft < row.scrollLeft ||
        current.offsetLeft + current.offsetWidth >
          row.scrollLeft + row.clientWidth
      ) {
        row.scrollLeft =
          current.offsetLeft - (row.clientWidth - current.offsetWidth) / 2;
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(row);
    scrollTarget.current?.scrollIntoView();
    scrollTarget.current = null;
    return () => observer.disconnect();
  }, [index, unified]);

  function select(next: number) {
    if (next === index) return;
    if (unified && track.current) {
      const archive = track.current.closest("section");
      const team = archive?.querySelector<HTMLElement>("#team");
      const top =
        track.current.closest(".year-picker")?.getBoundingClientRect().bottom ??
        0;
      if (team && team.getBoundingClientRect().top <= top + 10) {
        scrollTarget.current = team;
      } else if (archive && archive.getBoundingClientRect().top < 0) {
        scrollTarget.current = archive;
      }
    }
    chooseYear(next);
  }

  function arrow(left: boolean) {
    const newer = unified === left;
    return (
      <Button
        variant="outline"
        size="icon"
        disabled={newer ? index === years.length - 1 : index === 0}
        onClick={() => select(index + (newer ? 1 : -1))}
        aria-label={newer ? "Next academic year" : "Previous academic year"}
      >
        {left ? <ChevronLeft /> : <ChevronRight />}
      </Button>
    );
  }

  const timeline = (
    <div
      ref={track}
      className="timeline"
      role="group"
      aria-label="Choose an academic year"
    >
      <svg
        className="wide-track"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 50 C100 50 100 26 150 26 S300 74 350 74 S500 26 550 26 S700 74 750 74 S900 26 950 26 S1100 74 1150 74" />
      </svg>
      <svg
        className="small-track"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 30 H340 C411 30 411 130 340 130 H60 C-11 130 -11 230 60 230 H350" />
      </svg>
      {(unified ? newestFirst : years).map(
        ({ label, range, profiles, index: i }) => (
          <button
            key={label}
            aria-pressed={index === i}
            aria-label={
              (unified ? range : label) +
              ", " +
              profiles.map((event) => event.name).join(", ")
            }
            onClick={() => select(i)}
            aria-controls="recap team"
          >
            <Marks profiles={profiles} />
            <span className="year">{unified ? range : label}</span>
          </button>
        ),
      )}
    </div>
  );
  if (unified)
    return (
      <>
        <h2 id="events-title">Organizers</h2>
        <div className="year-picker">
          {arrow(true)}
          {timeline}
          {arrow(false)}
        </div>
      </>
    );
  return (
    <>
      <div className="between">
        <h2 id="events-title">Event timeline</h2>
        <div className="actions">
          {arrow(true)}
          {arrow(false)}
        </div>
      </div>
      {timeline}
    </>
  );
}

export function Archive() {
  const { theme } = useSite();
  const unified = theme === "n";
  const [index, chooseYear] = useControls().academicYear;
  const group = years[index];
  if (!group) return null;
  const teams = roster(group.team);
  const memberCount = teams.reduce(
    (total, role) => total + role.members.length,
    0,
  );
  const recaps = (
    <div className="recaps" id="recap" aria-live="polite" aria-atomic="true">
      {group.profiles.map((profile) => (
        <article key={profile.id} className="recap">
          <EventArt profile={profile} />
          <div className="event-copy">
            <div className="event-title">
              <h3>{profile.name}</h3>
              <span>
                {profile.year === group.start ? "Fall" : "Spring"}{" "}
                {profile.year}
              </span>
            </div>
            {unified && profile.id === "hacks12" ? (
              <>
                <p>
                  Join Detective Byte at the {venue(theme)} for our annual
                  programming sleepover, February 5 to 7, 2027.
                </p>
                <Go page="register">
                  Register for UGAHacks 12 <ArrowUpRight size={16} />
                </Go>
              </>
            ) : (
              <>
                <p>{profile.story}</p>
                {unified && <ArchiveLinks event={profile} />}
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
  const team = (
    <section id="team" aria-labelledby="team-title">
      <div className="between">
        {unified ? (
          <span id="team-title">{group.range} roster</span>
        ) : (
          <h2 id="team-title">Meet the team</h2>
        )}
        {unified ? (
          <Go page="" hash="events">
            Back to timeline <ArrowUp size={16} />
          </Go>
        ) : (
          <label className="roster-select">
            <Marks profiles={group.profiles} />
            <select
              value={index}
              onChange={(e) => chooseYear(Number(e.target.value))}
              aria-label="Team by academic year"
            >
              {academicYears.map(({ label }, i) => (
                <option key={label} value={i}>
                  {label} team
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </label>
        )}
      </div>
      {teams.map((group) => (
        <div className="team-group" key={index + group.name}>
          <h3>{group.name}</h3>
          <ul>
            {group.members.map((member) => (
              <li
                key={member.name}
                className={
                  unified && member.role === "Lead director"
                    ? "lead"
                    : undefined
                }
              >
                {unified ? (
                  <OrganizerCard member={member} team={group.name} />
                ) : (
                  <>
                    <Portrait seed={member.seed} />
                    <div>
                      {member.name}
                      {member.role && <small>{member.role}</small>}
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
  if (unified)
    return (
      <section id="events" aria-labelledby="events-title">
        <Timeline unified />
        <div className="yearbook">
          <div className="year-caption">
            <strong>{group.range}</strong>
            <span>
              {group.profiles.length === 1
                ? "1 event"
                : group.profiles.length + " events"}
            </span>
            <Go page="" hash="team">
              {memberCount} organizers <ArrowDown size={16} />
            </Go>
          </div>
          {recaps}
          {team}
        </div>
      </section>
    );
  return (
    <>
      <section id="events" aria-labelledby="events-title">
        <Timeline unified={false} />
        {recaps}
        <Go className="team-link" page="" hash="team">
          Meet the {group.label} team <ArrowDown size={16} />
        </Go>
      </section>
      {team}
    </>
  );
}
