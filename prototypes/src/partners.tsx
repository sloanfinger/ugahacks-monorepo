import {
  ArrowRight,
  ChevronDown,
  Clock3,
  MapPin,
  CircuitBoard,
  PenTool,
  Wrench,
  Terminal,
} from "lucide-react";
import { useId } from "react";
import { useControls } from "./demo";
import { Go } from "./navigation";

const programs = [
  {
    day: "23",
    title: "Build a light sensor",
    host: "Robotics Club + Open Lab",
    type: "UGA clubs",
    time: "2 to 3:30 pm",
    place: "Driftmier Engineering Center",
    description:
      "Wire a sensor to a microcontroller and program an LED to turn on when the room gets dark. The hosts provide kits for pairs. Bring a laptop.",
    icon: CircuitBoard,
  },
  {
    day: "25",
    title: "Portfolio feedback night",
    host: "Design Club",
    type: "UGA clubs",
    time: "6 to 7 pm",
    place: "Miller Learning Center",
    description:
      "Bring one project, even if it is still a sketch. Trade feedback with another student and revise the way you explain your design decisions.",
    icon: PenTool,
  },
  {
    day: "28",
    title: "Repair café",
    host: "Athens Makers",
    type: "Community",
    time: "5 to 7 pm",
    place: "Athens Community Workshop",
    description:
      "Bring a small broken item or join a repair in progress. Volunteers will help you diagnose common faults and practice using a multimeter.",
    icon: Wrench,
  },
  {
    day: "30",
    title: "Your first pull request",
    host: "Code Collective",
    type: "Community",
    time: "11 am to 12:15 pm",
    place: "Online",
    description:
      "Practice reviewing a change and submitting a patch in a sample repository. Install Git before the workshop. The host will share a meeting link with attendees.",
    icon: Terminal,
  },
];

export function PartnerEvents() {
  const {
    partnerFilter: [filter, setFilter],
    partnerDetails: [details, setDetails],
  } = useControls();
  const id = useId();
  return (
    <div className="wrap partners">
      <div className="partner-intro">
        <h1>Partner events</h1>
        <p>
          UGA clubs and community groups host these events. Looking for a
          hackathon, CADathon or Makeathon?{" "}
          <Go page="" hash="events">
            See our events <ArrowRight size={16} />
          </Go>
        </p>
      </div>
      <div className="between partner-heading">
        <h2>January 2027</h2>
        <div className="filter" role="group" aria-label="Filter by host">
          {["All events", "UGA clubs", "Community"].map((type) => (
            <button
              key={type}
              aria-pressed={type === filter}
              onClick={() => {
                setFilter(type);
                setDetails(undefined);
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      {programs
        .filter((item) => filter === "All events" || item.type === filter)
        .map(({ day, title, host, time, place, description, icon: Icon }) => {
          const expanded = details === title;
          const detailId = id + day;
          return (
            <article key={title}>
              <h3>
                <button
                  aria-expanded={expanded}
                  aria-controls={detailId}
                  onClick={() => setDetails(expanded ? undefined : title)}
                >
                  <time dateTime={"2027-01-" + day}>
                    Jan <b>{day}</b>
                  </time>
                  <span className="program-icon">
                    <Icon />
                  </span>
                  <span className="partner-name">
                    {title}
                    <small>{host}</small>
                  </span>
                  <span className="when">
                    <span>
                      <Clock3 />
                      {time}
                    </span>
                    <span>
                      <MapPin />
                      {place}
                    </span>
                  </span>
                  <ChevronDown className="expand" />
                </button>
              </h3>
              <div hidden={!expanded} id={detailId} className="partner-details">
                <p>{description}</p>
              </div>
            </article>
          );
        })}
      <div className="partner-note">
        <p>
          These are sample events. Check with the host about EL eligibility
          before you attend.
        </p>
        <Go page="el">
          View EL progress <ArrowRight size={16} />
        </Go>
      </div>
    </div>
  );
}
