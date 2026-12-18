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

export function Archive() {
  const { theme } = useSite();
  const unified = theme === "n";
  const [index, chooseYear] = useControls().academicYear;
  const group = academicYears[index];
  if (!group) return null;
  const teams = roster(group.team);
  const memberCount = teams.reduce(
    (total, role) => total + role.members.length,
    0,
  );
  const timeline = (
    <>
      <div className="between">
        <h2 id="events-title">
          {unified ? "Events and teams" : "Event timeline"}
        </h2>
        <div className="actions">
          <Button
            variant="outline"
            size="icon"
            disabled={index === 0}
            onClick={() => chooseYear(index - 1)}
            aria-label="Previous academic year"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            disabled={index === academicYears.length - 1}
            onClick={() => chooseYear(index + 1)}
            aria-label="Next academic year"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div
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
        {academicYears.map(({ label, profiles }, i) => (
          <button
            key={label}
            aria-pressed={index === i}
            aria-label={
              label + ", " + profiles.map((event) => event.name).join(", ")
            }
            onClick={() => chooseYear(i)}
            aria-controls="recap team"
          >
            <Marks profiles={profiles} />
            <span className="year">{label}</span>
          </button>
        ))}
      </div>
    </>
  );
  const recaps = (
    <div className="recaps" id="recap" aria-live="polite" aria-atomic="true">
      {group.profiles.map((profile) => (
        <article key={profile.id} className="recap">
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
              <p>{profile.story}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
  const team = (
    <section id="team" aria-labelledby="team-title">
      <div className="between">
        <h2 id="team-title">
          {unified ? "Meet the " + group.label + " team" : "Meet the team"}
        </h2>
        {unified ? (
          <Go page="" hash="events">
            Change year <ArrowUp size={16} />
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
        <div className="team-group" key={group.name}>
          <h3>{group.name}</h3>
          <ul>
            {group.members.map((member) => (
              <li key={member.name}>
                <Portrait seed={member.seed} />
                <div>
                  {member.name}
                  {member.role && <small>{member.role}</small>}
                </div>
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
        {timeline}
        <div className="yearbook">
          <div className="year-caption">
            <strong>{group.label}</strong>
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
        {timeline}
        {recaps}
        <Go className="team-link" page="" hash="team">
          Meet the {group.label} team <ArrowDown size={16} />
        </Go>
      </section>
      {team}
    </>
  );
}
