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
  const index = events.findIndex((event) => event.id === id);
  const current = events[index];
  if (!current) return null;
  const previous = events[index - 1];
  const next = events[index + 1];
  return (
    <>
      <section id="events" aria-labelledby="events-title">
        <div className="between">
          <h2 id="events-title">Event timeline</h2>
          <div className="actions">
            <Button
              variant="outline"
              size="icon"
              disabled={!previous}
              onClick={() => previous && select(previous.id)}
              aria-label="Previous event"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={!next}
              onClick={() => next && select(next.id)}
              aria-label="Next event"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="timeline" role="group" aria-label="Choose an event">
          <svg
            className="wide-track"
            viewBox="0 0 1400 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M50 50 C100 50 100 26 150 26 S300 74 350 74 S500 26 550 26 S700 74 750 74 S900 26 950 26 S1100 74 1150 74 S1300 26 1350 26" />
          </svg>
          <svg
            className="small-track"
            viewBox="0 0 400 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M50 30 H340 C411 30 411 130 340 130 H60 C-11 130 -11 230 60 230 H340 C411 230 411 330 340 330 H250" />
          </svg>
          {events.map((event) => (
            <button
              key={event.id}
              aria-pressed={id === event.id}
              aria-label={event.name + ", " + event.year}
              onClick={() => select(event.id)}
              aria-controls="recap team"
            >
              <span className="event-mark">
                <EventMark event={event} />
              </span>
              {event.label}
              <small>{event.year}</small>
            </button>
          ))}
        </div>
        <article
          className="recap"
          id="recap"
          aria-live="polite"
          aria-atomic="true"
        >
          <img
            className={current.id}
            src={"/archive/" + current.id + ".webp"}
            alt={current.name}
          />
          <div>
            <h3>{current.title}</h3>
            <p>{current.story}</p>
            <Go page="" hash="team">
              Meet the {current.name} team <ArrowDown size={16} />
            </Go>
          </div>
        </article>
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
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name} · {event.year}
                </option>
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
