import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
} from "lucide-react";
import { useControls } from "./demo";
import { Button } from "./components/ui/button";
import { Portrait } from "./portrait";
import { Go } from "./navigation";
import { events, roster } from "./events";

type ArchiveEvent = (typeof events)[number];

const years = [...new Set(events.map((event) => event.year))].map((year) => ({
  year,
  profiles: events.filter((event) => event.year === year),
}));

function EventMark({ event }: { event: ArchiveEvent }) {
  if (event.mark === "byte2") return <b>II</b>;
  const src =
    event.mark === "byte12"
      ? "/byte-12.png"
      : "/archive/" + event.mark + ".webp";
  return <img className={event.mark} src={src} alt="" />;
}

export function Archive() {
  const [id, select] = useControls().event;
  const index = years.findIndex((group) =>
    group.profiles.some((event) => event.id === id),
  );
  const current = events.find((event) => event.id === id);
  const group = years[index];
  if (!current || !group) return null;
  function chooseYear(index: number) {
    const latest = years[index]?.profiles.at(-1);
    if (latest) select(latest.id);
  }
  return (
    <>
      <section id="events" aria-labelledby="events-title">
        <div className="between">
          <h2 id="events-title">Event timeline</h2>
          <div className="actions">
            <Button
              variant="outline"
              size="icon"
              disabled={index === 0}
              onClick={() => chooseYear(index - 1)}
              aria-label="Previous year"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={index === years.length - 1}
              onClick={() => chooseYear(index + 1)}
              aria-label="Next year"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="timeline" role="group" aria-label="Choose a year">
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
          {years.map(({ year, profiles }, i) => (
            <button
              key={year}
              aria-pressed={group.year === year}
              aria-label={
                year + ", " + profiles.map((event) => event.name).join(", ")
              }
              onClick={() => chooseYear(i)}
              aria-controls="recap team"
            >
              <span className="year-marks">
                {profiles.map((event) => (
                  <span className="event-mark" key={event.id}>
                    <EventMark event={event} />
                  </span>
                ))}
              </span>
              <span className="year">{year}</span>
            </button>
          ))}
        </div>
        <div
          className="recaps"
          id="recap"
          aria-live="polite"
          aria-atomic="true"
        >
          {group.profiles.map((profile) => (
            <article key={profile.id} className="recap">
              <div className={"event-art " + profile.id}>
                <img
                  src={"/archive/" + profile.id + ".webp"}
                  alt={profile.name}
                />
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
                <h3>{profile.name}</h3>
                <p>{profile.story}</p>
                <Go page="" hash="team" onClick={() => select(profile.id)}>
                  Meet the {profile.name} team <ArrowDown size={16} />
                </Go>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="team" aria-labelledby="team-title">
        <div className="between">
          <h2 id="team-title">Meet the team</h2>
          <label className="roster-select">
            <span className="event-mark" aria-hidden="true">
              <EventMark event={current} />
            </span>
            <select
              value={id}
              onChange={(e) => {
                const match = events.find(
                  (event) => event.id === e.target.value,
                );
                if (match) select(match.id);
              }}
              aria-label="Event for team"
            >
              {years.map(({ year, profiles }) => (
                <optgroup key={year} label={String(year)}>
                  {profiles.map((event) => (
                    <option key={event.id} value={event.id}>
                      {event.name} · {event.year}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={17} />
          </label>
        </div>
        {roster(current.team).map((group) => (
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
    </>
  );
}
