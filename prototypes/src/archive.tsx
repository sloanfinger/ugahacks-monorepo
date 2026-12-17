import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useControls } from "./demo";
import { Button } from "./components/ui/button";
import { Portrait } from "./portrait";

const history = [
  {
    year: 2015,
    title: "The first sleepover",
    story:
      "Two roommates organized the first UGAHacks at the Lamar Dodd School of Art. Fewer than 100 hackers built 36 projects.",
  },
  {
    year: 2016,
    title: "A move downtown",
    story:
      "UGAHacks moved downtown to Thinc Studios. Students worked on beanbags, attended workshops and submitted 24 projects.",
  },
  {
    year: 2018,
    title: "Back at Thinc Studios",
    story:
      "At Thinc Studios, 150 hackers worked around shared tables and submitted 26 projects.",
  },
  {
    year: 2019,
    title: "A return to Lamar Dodd",
    story:
      "The hackathon returned to the Lamar Dodd School of Art, where 450 students built more than 50 projects.",
  },
  {
    year: 2020,
    title: "Byte in space",
    story:
      "The Miller Learning Center became our new home. Our space theme brought 500 hackers and more than 70 projects to campus.",
  },
  {
    year: 2021,
    title: "Our first virtual weekend",
    story:
      "Our first online hackathon brought together 411 participants for live workshops, fireside chats and project demos.",
  },
  {
    year: 2022,
    title: "Byte goes 8-bit",
    story:
      "Our first hybrid hackathon brought 800 students together online and at the Miller Learning Center.",
    make: {
      name: "Makeathon",
      title: "Designing for sustainability",
      image: "make8",
      story:
        "At our first Makeathon, 200 makers spent 24 hours designing software and 3D models around sustainability at the Driftmier Engineering Center.",
    },
  },
  {
    year: 2023,
    title: "A weekend of travel",
    story:
      "More than 600 travelers joined our adventure weekend. Hackers at the Miller Learning Center submitted 126 projects.",
    make: {
      name: "Makeathon II",
      title: "Ocean conservation",
      image: "make2",
      story:
        "Makers used 3D printing and recycled materials to build projects about ocean conservation in 24 hours.",
    },
  },
  {
    year: 2024,
    title: "A superhero weekend",
    story:
      "Students submitted 112 projects after 48 hours of workshops and hacking at the Miller Learning Center.",
  },
  {
    year: 2025,
    title: "Ten years of UGAHacks",
    story:
      "We celebrated our tenth hackathon with rock and roll, 12 sponsors and 150 project submissions.",
  },
  {
    year: 2026,
    title: "A weekend of magic",
    story:
      "More than 500 hackers from 16 schools built 151 projects at the Miller Learning Center.",
  },
];

function edition(number: number) {
  return number === 10 ? "X" : String(number);
}

function Mascot({ number }: { number: number }) {
  if (number === 2) return <b aria-hidden="true">II</b>;
  const src =
    number === 12
      ? "/byte-12.png"
      : "/archive/byte" + edition(number).toLowerCase() + ".webp";
  return <img src={src} alt="" />;
}

export function Timeline() {
  const [index = history.length - 1, select] = useControls().event;
  const current = history[index];
  if (!current) return null;
  const number = edition(index + 1);
  const events = [
    {
      name: "UGAHacks " + number,
      title: current.title,
      image: "hacks" + number.toLowerCase(),
      story: current.story,
    },
  ];
  if (current.make) events.push(current.make);
  return (
    <section id="events" aria-labelledby="events-title">
      <div className="between">
        <h2 id="events-title">Past events</h2>
        <div className="actions">
          <Button
            variant="outline"
            size="icon"
            disabled={index === 0}
            onClick={() => select(index - 1)}
            aria-label="Previous year"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            disabled={index === history.length - 1}
            onClick={() => select(index + 1)}
            aria-label="Next year"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="timeline" role="group" aria-label="Event year">
        <svg
          className="wide-track"
          viewBox="0 0 1100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M50 50 Q100 50 150 26 T250 50 T350 74 T450 50 T550 26 T650 50 T750 74 T850 50 T950 26 T1050 50" />
        </svg>
        <svg
          className="small-track"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M50 36 H340 C411 36 411 136 340 136 H60 C-11 136 -11 236 60 236 H250" />
        </svg>
        {history.map(({ year }, i) => (
          <button
            key={year}
            type="button"
            aria-pressed={index === i}
            aria-label={String(year)}
            onClick={() => select(i)}
          >
            <span>
              <Mascot number={i + 1} />
            </span>
            {year}
          </button>
        ))}
      </div>
      <div className="recaps" aria-live="polite">
        {events.map((event) => (
          <article key={event.name}>
            <img src={"/archive/" + event.image + ".webp"} alt={event.name} />
            <div>
              <h3>{event.title}</h3>
              <p>{event.story}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// The original rosters supply group sizes and titles. Names and portraits are fictional.
const currentDirectors = [
  "Lead",
  "Marketing",
  "Logistics + CE",
  "Logistics + CE",
  "Sponsorship",
  "Tech",
];
const directors = ["Lead", "Marketing", "Logistics", "Sponsorship", "Tech"];
const webDirectors = [
  "Lead",
  "Finance",
  "Logistics",
  "Marketing",
  "Sponsorship",
  "Web",
];
const teams = [
  {
    number: 12,
    directors: currentDirectors,
    advisors: 5,
    marketing: 5,
    logistics: 10,
    sponsorship: 10,
    tech: 4,
  },
  {
    number: 11,
    directors: currentDirectors,
    advisors: 7,
    marketing: 6,
    logistics: 9,
    sponsorship: 5,
    tech: 5,
  },
  {
    number: 10,
    directors: ["Lead", ...currentDirectors],
    advisors: 6,
    marketing: 5,
    logistics: 10,
    sponsorship: 4,
    tech: 6,
  },
  {
    number: 9,
    directors,
    advisors: 5,
    marketing: 6,
    logistics: 10,
    sponsorship: 5,
    tech: 8,
  },
  {
    number: 8,
    directors,
    advisors: 0,
    marketing: 5,
    logistics: 8,
    sponsorship: 5,
    tech: 3,
  },
  {
    number: 7,
    directors: ["", "", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 12,
    sponsorship: 2,
    tech: 2,
  },
  {
    number: 6,
    directors: webDirectors,
    advisors: 5,
    marketing: 3,
    logistics: 4,
    sponsorship: 8,
    tech: 6,
  },
  {
    number: 5,
    directors: [...webDirectors, "Sponsorship"],
    advisors: 4,
    marketing: 1,
    logistics: 4,
    sponsorship: 3,
    tech: 5,
  },
  {
    number: 4,
    directors: ["Lead", "", "Marketing", "Logistics", "Sponsorship"],
    advisors: 3,
    marketing: 1,
    logistics: 1,
    sponsorship: 4,
    tech: 1,
  },
  {
    number: 3,
    directors: ["Lead", "", ""],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 2,
    tech: 0,
  },
  {
    number: 2,
    directors: ["Lead"],
    advisors: 0,
    marketing: 2,
    logistics: 2,
    sponsorship: 0,
    tech: 1,
  },
  {
    number: 1,
    directors: ["Lead"],
    advisors: 0,
    marketing: 1,
    logistics: 1,
    sponsorship: 0,
    tech: 1,
  },
];
const first =
  "Sam Kit Leo Jules Mina Theo Ada Nina Finn Maya Izzy Ravi Eli Rose Remy Nia Max Ben Mia Jordan Kai Blake Noor Amari Leila Skye Robin Ari June Owen Dev Sol Sasha Lee Frankie Sage Jamie Rowan Luz Milo Juno".split(
    " ",
  );
const last =
  "Lane Rose Brook Dale Yu Kim Osei Cruz Grey Rao Park Stone Shah Bell Miller Fox Lin Cole Ahmed Chen Ortiz Brooks Woods Patel Avery Lee Young Reed Tran Diaz Ali Hall Khan Rivers Baker Ellis Clark Quinn Flores Holt Oak".split(
    " ",
  );
function roster(team: (typeof teams)[number]) {
  const { number } = team;
  const groups = [
    { name: "Directors", size: team.directors.length },
    { name: "Advisors", size: team.advisors },
    { name: "Marketing", size: team.marketing },
    {
      name: number >= 10 ? "Logistics + CE" : "Logistics",
      size: team.logistics,
    },
    { name: "Sponsorship", size: team.sponsorship },
    { name: number >= 4 && number <= 6 ? "Web" : "Tech", size: team.tech },
  ];
  let offset = 0;
  return groups
    .filter((group) => group.size > 0)
    .map((group) => {
      const members = Array.from({ length: group.size }, (_, i) => {
        const id = offset++;
        const seed = (id + number - 12 + first.length) % first.length;
        const name = first[seed] + " " + last[seed];
        const director = team.directors[id];
        let role = director ? director + " director" : "";
        if (number === 5 && director === "Sponsorship")
          role = "Sponsorship co-director";
        if (
          number === 6 &&
          ["Marketing", "Web", "Sponsorship"].includes(group.name) &&
          i < 2
        )
          role = "Advisor";
        return { name, role, seed };
      });
      return { name: group.name, members };
    });
}
export function Team() {
  const [year, setYear] = useControls().year;
  const team = teams.find((t) => "UGAHacks " + edition(t.number) === year);
  if (!team) return null;
  return (
    <section id="team" aria-labelledby="team-title">
      <div className="between">
        <h2 id="team-title">Meet the team</h2>
        <label className="roster-select">
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label="Choose a team"
          >
            {teams.map((t) => (
              <option key={t.number}>UGAHacks {edition(t.number)}</option>
            ))}
          </select>
          <ChevronDown size={17} />
        </label>
      </div>
      <div className="mascot">
        <Mascot number={team.number} />
        {team.number >= 5 ? "Byte, our mascot" : year + " logo"}
      </div>
      {roster(team).map((group) => (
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
}
