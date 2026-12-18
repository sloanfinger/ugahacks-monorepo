import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  GraduationCap,
  List,
  MapPin,
} from "lucide-react";
import { useId } from "react";
import { Button } from "./components/ui/button";
import { ArchiveLinks, EventArt } from "./archive";
import { academicYears, venue } from "./events";
import { useControls, useData } from "./demo";
import { Go, useSite } from "./navigation";
import { localDate, eventTime, type Program } from "./workspace";

function Flagships() {
  const { theme } = useSite();
  const year = academicYears.at(-1);
  if (!year) return null;
  return (
    <>
      <div className="between flagship-heading">
        <h1>Events</h1>
        <Go page="" hash="events">
          Organizer archive <ArrowRight size={16} />
        </Go>
      </div>
      <div className="recaps">
        {year.profiles
          .slice()
          .reverse()
          .map((profile) => {
            const hacks = profile.id === "hacks12";
            return (
              <section className="recap" key={profile.id}>
                <EventArt profile={profile} />
                <div className="event-copy">
                  <h2>{profile.name}</h2>
                  <p>
                    {hacks
                      ? "February 5 to 7, 2027 · " + venue(theme)
                      : "October 24 and 25, 2026 · Driftmier Engineering Center"}
                  </p>
                  <p>
                    {hacks
                      ? "Build a project in 36 hours. This is the hackathon for EL credit."
                      : "Teams built 3D models for engineering challenges at our fall design competition."}
                  </p>
                  {hacks ? (
                    <Button asChild>
                      <Go page="register">
                        Register for UGAHacks 12 <ArrowRight />
                      </Go>
                    </Button>
                  ) : (
                    <ArchiveLinks event={profile} />
                  )}
                </div>
              </section>
            );
          })}
      </div>
    </>
  );
}

function Calendar({ items }: { items: Program[] }) {
  const {
    month: [month, setMonth],
    day: [day, setDay],
    partnerDetails: [, show],
  } = useControls();
  const first = localDate(month + "-01");
  const label = first.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const count = new Date(
    first.getFullYear(),
    first.getMonth() + 1,
    0,
  ).getDate();
  function move(delta: number) {
    const next = new Date(first.getFullYear(), first.getMonth() + delta, 1);
    setMonth(
      next.getFullYear() + "-" + String(next.getMonth() + 1).padStart(2, "0"),
    );
    setDay(undefined);
    show(undefined);
  }
  return (
    <div className="month-grid">
      <div className="between">
        <Button
          size="icon"
          variant="ghost"
          aria-label="Previous month"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </Button>
        <h3 aria-live="polite">{label}</h3>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Next month"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <div className="days">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const date = month + "-" + String(i + 1).padStart(2, "0");
          const events = items.filter((e) => e.date === date);
          const hasCredit = events.some((e) => e.hours > 0);
          return (
            <button
              key={date}
              style={
                i === 0 ? { gridColumnStart: first.getDay() + 1 } : undefined
              }
              disabled={!events.length}
              aria-label={
                label +
                " day " +
                (i + 1) +
                ", " +
                events.length +
                " events" +
                (hasCredit ? ", EL eligible" : "")
              }
              aria-pressed={date === day}
              onClick={() => {
                setDay(day === date ? undefined : date);
                show(undefined);
              }}
            >
              {i + 1}
              {events.length > 0 && (
                <span className={hasCredit ? "eligible" : ""}>
                  {hasCredit ? "EL" : events.length}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p aria-live="polite">
        {day ? (
          <button onClick={() => setDay(undefined)}>
            Show all events in {label}
          </button>
        ) : (
          "Select a date to see its events. Dates marked EL offer credit."
        )}
      </p>
    </div>
  );
}
function Listing({ item }: { item: Program }) {
  const [details, setDetails] = useControls().partnerDetails;
  const expanded = details === item.id;
  const id = useId();
  const Icon = item.icon ?? CalendarDays;
  const date = localDate(item.date);
  return (
    <article>
      <h3>
        <button
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setDetails(expanded ? undefined : item.id)}
        >
          <time dateTime={item.date}>
            {date.toLocaleDateString("en-US", { month: "short" })}
            <b>{date.getDate()}</b>
            {date.getFullYear()}
          </time>
          <span className="program-icon">
            <Icon />
          </span>
          <span className="partner-name">
            {item.title}
            <small>
              {[item.owner, item.cohost].filter(Boolean).join(" + ")}
            </small>
            <span className={item.hours ? "credit eligible" : "credit"}>
              {item.hours ? (
                <>
                  <GraduationCap size={16} />
                  {item.hours} h EL
                  {!item.community && item.owner !== "UGAHacks" ? " · SRO" : ""}
                </>
              ) : (
                "No EL credit"
              )}
            </span>
          </span>
          <span className="when">
            <span>
              <Clock3 />
              {eventTime(item)} ET
            </span>
            <span>
              <MapPin />
              {item.place}
            </span>
          </span>
          <ChevronDown className="expand" />
        </button>
      </h3>
      <div hidden={!expanded} id={id} className="partner-details">
        <p>{item.description}</p>
        {item.hours > 0 && (
          <Go page="el-credit">
            How to earn credit <ArrowRight size={16} />
          </Go>
        )}
      </div>
    </article>
  );
}
export function EventsPage() {
  const {
    workspace: { programs },
  } = useData();
  const {
    partnerFilter: [filter, setFilter],
    calendar: [calendar, setCalendar],
    creditOnly: [credit, setCredit],
    month: [month],
    day: [day, setDay],
    partnerDetails: [, show],
  } = useControls();
  const workshops = programs.filter(
    (item) => item.published && item.owner === "UGAHacks",
  );
  const items = programs
    .filter(
      (item) =>
        item.published &&
        item.owner !== "UGAHacks" &&
        (filter === "All events" ||
          (item.community ? "Community" : "UGA clubs") === filter) &&
        (!credit || item.hours > 0),
    )
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const visible = items.filter(
    (item) => !calendar || item.date.startsWith(day ?? month),
  );
  function reset() {
    setDay(undefined);
    show(undefined);
  }
  return (
    <div className="wrap partners">
      <Flagships />
      {workshops.length > 0 && (
        <section id="workshops">
          <h2 className="partner-heading">UGAHacks workshops</h2>
          {workshops.map((item) => (
            <Listing key={item.id} item={item} />
          ))}
        </section>
      )}
      <section id="partners">
        <div className="between partner-heading">
          <h2>Partner events</h2>
          <div className="filter" role="group" aria-label="View events">
            <button
              aria-pressed={!calendar}
              onClick={() => {
                reset();
                setCalendar(false);
              }}
            >
              <List size={16} />
              List
            </button>
            <button
              aria-pressed={calendar}
              onClick={() => {
                reset();
                setCalendar(true);
              }}
            >
              <CalendarDays size={16} />
              Calendar
            </button>
          </div>
        </div>
        <p>
          Look for the EL badge to earn involvement hours. SRO events also count
          toward the student organization requirement.{" "}
          <Go page="el-credit">
            Read the EL guide <ArrowRight size={16} />
          </Go>
        </p>
        <div className="between program-tools">
          <div className="filter" role="group" aria-label="Filter by host">
            {["All events", "UGA clubs", "Community"].map((type) => (
              <button
                key={type}
                aria-pressed={filter === type}
                onClick={() => {
                  reset();
                  setFilter(type);
                }}
              >
                {type}
              </button>
            ))}
          </div>
          <label className="tick">
            <input
              type="checkbox"
              checked={credit}
              onChange={(e) => {
                reset();
                setCredit(e.target.checked);
              }}
            />
            EL credit only
          </label>
        </div>
        {calendar && <Calendar items={items} />}
        <div aria-live="polite">
          {visible.map((item) => (
            <Listing key={item.id} item={item} />
          ))}
          {!visible.length && (
            <p className="py-8">
              No events match this view. Try another month or filter.
            </p>
          )}
        </div>
        <div className="partner-note">
          <p>All listings use sample data. Times are Eastern.</p>
          <Go page="el">
            View EL progress <ArrowRight size={16} />
          </Go>
        </div>
      </section>
    </div>
  );
}
export function CreditGuide() {
  return (
    <div className="wrap credit-guide">
      <div className="guide-intro">
        <div>
          <h1>Experiential learning</h1>
          <p>
            Earn UGA experiential learning credit through UGAHacks 12. Start in
            the fall or spring of the 2026–27 academic year.
          </p>
          <div className="actions">
            <Button asChild>
              <Go page="el">
                Check my progress <ArrowRight />
              </Go>
            </Button>
            <Go page="events" hash="partners">
              Find EL events <CalendarDays size={18} />
            </Go>
          </div>
        </div>
        <img src="/byte-12.png" alt="" />
      </div>
      <div className="guide-body">
        <ol>
          <li>
            <h2>Attend an information session</h2>
            <p>
              Choose one session before the hackathon or on opening day. Check
              in so the organizers can verify your attendance.
            </p>
          </li>
          <li>
            <h2>Earn involvement hours</h2>
            <p>
              Attend eligible workshops or competitions during the same academic
              year. At least 3 hours must come through a UGA student
              organization (SRO). Those hours count toward your total.
            </p>
            <p>
              Write an individual reflection of at least 100 words for each
              activity. Aim to submit it within a week. Describe what you tried
              and what you learned.
            </p>
            <details>
              <summary>When do hours count?</summary>
              <p>
                You can submit before the club uploads attendance. Hours stay
                pending until the host verifies attendance and approves your
                reflection. MyByte tracks quarter hours. If 0.5 hours of a
                2-hour activity overlap another event, 1.5 hours count and 0.5
                stay pending for review.
              </p>
            </details>
          </li>
          <li>
            <h2>Complete the 36-hour hackathon</h2>
            <p>
              Register for UGAHacks 12 and check in. Build your main project on
              your own or with up to three teammates. The 36 hours are separate
              from involvement hours.
            </p>
            <Go page="register">
              Register for UGAHacks 12 <ArrowRight size={16} />
            </Go>
          </li>
          <li>
            <h2>Submit your project and reflection</h2>
            <p>
              Submit the main project on Devpost. Include a public GitHub
              repository with a README. In the project log, describe your goals,
              contributions, challenges and what you learned. Disclose any use
              of AI tools. You can include a demo link.
            </p>
            <p>
              Share the Devpost link in MyByte. Write your own hackathon
              reflection of at least 200 words. Aim to finish all submissions by
              spring reading day. MyByte keeps submissions open after reminders.
            </p>
          </li>
        </ol>
        <aside>
          <div className="panel">
            <GraduationCap size={34} />
            <h2>How many hours?</h2>
            <p>
              Aim for 12 involvement hours until reviewers assess your project
              tier.
            </p>
            <dl>
              {[
                ["Beginner", 12],
                ["Intermediate", 9],
                ["Advanced", 6],
              ].map(([level, hours]) => (
                <div className="between" key={level}>
                  <dt>{level}</dt>
                  <dd>{hours} h</dd>
                </div>
              ))}
            </dl>
            <p>Each total includes at least 3 SRO hours.</p>
          </div>
          <p>
            MyByte tracks your progress. UGA makes the final decision outside
            MyByte.
          </p>
          <Go page="contact" hash="learning">
            Contact the EL team <ArrowRight size={16} />
          </Go>
        </aside>
      </div>
    </div>
  );
}
