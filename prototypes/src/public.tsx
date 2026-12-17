import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useControls } from "./demo";
import { Art } from "./art";
import { Button } from "./components/ui/button";
import { Go, Logo, useSite } from "./navigation";

const history = [
  {
    year: 2026,
    name: "UGAHacks 11",
    image: "hacks11banner.webp",
    text: "More than 500 hackers from 16 schools built 151 projects during a weekend of magic at the Miller Learning Center.",
  },
  {
    year: 2025,
    name: "UGAHacks X",
    image: "hacksxbanner.png",
    text: "We celebrated our tenth hackathon with rock and roll, 12 sponsors and 150 project submissions.",
  },
  {
    year: 2024,
    name: "UGAHacks 9",
    image: "hacks9banner.png",
    text: "Students spent a superhero weekend at the Miller Learning Center and submitted 112 projects.",
  },
];
const groups = [
  ["Directors", "Coordinate the hackathon and recruit volunteers."],
  ["Design", "Draw Byte and design each event site."],
  ["Technology", "Build MyByte and help hackers with their projects."],
  ["Outreach", "Connect students with mentors and sponsors."],
];
const teams = [
  {
    year: "UGAHacks 12",
    names: ["Sam Lane", "Kit Rose", "Leo Brook", "Jules Dale"],
  },
  {
    year: "UGAHacks 11",
    names: ["Juno Oak", "Eli Stone", "Skye Glen", "Remy Hill"],
  },
  {
    year: "UGAHacks X",
    names: ["Lee Fern", "Jamie West", "Ari Bell", "Nico Finch"],
  },
];
function Team() {
  const [year, setYear] = useControls().year;
  const team = teams.find((t) => t.year === year);
  return (
    <section id="team">
      <div>
        <h2>Meet the team</h2>
        <div className="years" role="group" aria-label="Choose a team">
          {teams.map((t) => (
            <button
              key={t.year}
              onClick={() => setYear(t.year)}
              aria-pressed={year === t.year}
            >
              {t.year}
            </button>
          ))}
        </div>
      </div>
      <div className="teams" aria-live="polite">
        {groups.map(([group, job], i) => (
          <div key={group}>
            <div className="eyebrow">{group}</div>
            <h3>{team?.names[i]}</h3>
            <p>{job}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
function History() {
  const { theme } = useSite();
  const [start, select] = useControls().event;
  const ordered = history.slice(start).concat(history.slice(0, start));
  return (
    <section id="events">
      <div className="between">
        <h2>Past events</h2>
        {(theme === "b" || theme === "g") && (
          <div className="actions">
            <Button
              size="icon"
              variant="outline"
              aria-label="Previous event"
              onClick={() =>
                select((start + history.length - 1) % history.length)
              }
            >
              <ChevronLeft />
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label="Next event"
              onClick={() => select((start + 1) % history.length)}
            >
              <ChevronRight />
            </Button>
          </div>
        )}
      </div>
      <div className="archive" aria-live="polite">
        {(theme === "g" ? ordered.slice(0, 1) : ordered).map((event) => (
          <article key={event.year}>
            <img src={"/" + event.image} alt="" />
            <div>
              <h3>
                <span>{event.year}</span>
                {event.name}
              </h3>
              <p>{event.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function EventLink() {
  return (
    <Button asChild>
      <Go page="register">
        Register for UGAHacks 12 <ArrowUpRight />
      </Go>
    </Button>
  );
}
function EventMeta() {
  return (
    <div className="event-meta">
      <span>
        <CalendarDays />
        Feb 5 to 7, 2027
      </span>
      <span>
        <MapPin />
        Tate Student Center
      </span>
    </div>
  );
}
function Banner() {
  return (
    <Go page="register" className="announcement">
      UGAHacks 12 registration is open <ArrowRight size={17} />
    </Go>
  );
}
function Hero() {
  const { theme } = useSite();
  if (theme === "b")
    return (
      <>
        <Banner />
        <div className="hero">
          <div className="wrap">
            <div className="campus-laptop">
              <img src="/laptop.svg" alt="The Georgia campus inside a laptop" />
            </div>
            <div className="hero-copy">
              <h1>
                Boot up your dreams.
                <br />
                <span className="sr-only">Create. Inspire. Code.</span>
                <em className="typed" aria-hidden="true">
                  <span>Create.</span>
                  <span>Inspire.</span>
                  <span>Code.</span>
                </em>
              </h1>
              <EventMeta />
              <div className="actions">
                <Button variant="outline" asChild>
                  <Go page="" hash="about">
                    Learn more about UGAHacks
                  </Go>
                </Button>
                <EventLink />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  if (theme === "f")
    return (
      <div className="invitation">
        <div className="letter">
          <div className="return-address">
            UGAHacks
            <br />
            University of Georgia
            <br />
            Athens, GA 30602
          </div>
          <h1>
            See you in <em>Athens.</em>
          </h1>
          <p>
            You're invited to UGAHacks 12. Bring your laptop and an idea for a
            project. We'll have mentors, meals and 36 hours to build it
            together.
          </p>
          <EventMeta />
          <div className="reply">
            <EventLink />
            <span>Registration is open</span>
          </div>
        </div>
      </div>
    );
  if (theme === "g")
    return (
      <div className="console-home wrap">
        <div className="console-main">
          <div className="eyebrow">Registration open</div>
          <h1>
            UGAHacks <span>12</span>
          </h1>
          <p>
            36 hours to build your project at the University of Georgia. All
            majors and experience levels welcome.
          </p>
          <EventMeta />
          <EventLink />
        </div>
        <History />
      </div>
    );
  if (theme === "e")
    return (
      <div className="poster">
        <div className="poster-title">
          <div className="eyebrow">University of Georgia · Athens, GA</div>
          <h1>UGAHacks</h1>
          <p>A student-run hackathon since 2015.</p>
        </div>
        <Art theme="e" />
        <div className="poster-event">
          <div className="eyebrow">Registration open</div>
          <h2>UGAHacks 12</h2>
          <EventMeta />
          <EventLink />
        </div>
      </div>
    );
  return (
    <>
      <Banner />
      <div className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">University of Georgia · Athens, GA</div>
            <h1>
              Boot up your
              <br />
              dreams.
              <br />
              <em>Code.</em>
            </h1>
            <p>
              Join UGAHacks for 36 hours of coding, workshops and late-night
              snacks. Beginners welcome.
            </p>
            <EventMeta />
            <div className="actions">
              <EventLink />
              <Go page="" hash="about">
                About us <ArrowRight size={16} />
              </Go>
            </div>
          </div>
          <Art theme={theme} />
        </div>
      </div>
    </>
  );
}
function About() {
  const { theme } = useSite();
  return (
    <section id="about">
      <div className="about-title">
        <div className="eyebrow">About us</div>
        <h2>Students run the show.</h2>
      </div>
      <div className="story">
        <p>
          UGAHacks is a student-run nonprofit at the University of Georgia.
          Every year, we host a programming sleepover in Athens, Georgia.
        </p>
        <p>
          Our first hackathon in 2015 brought together 200 hackers and six
          sponsors. Today, more than 600 hackers join us for workshops, project
          demos and late-night snacks. Our mascot Byte has been part of the
          weekend since 2019.
        </p>
        <p>
          Beginners can find a mentor at the event. UGA students can track
          eligible workshops and club activities in MyByte.
        </p>
        <Go page="el">
          Explore EL progress <ArrowRight size={16} />
        </Go>
      </div>
      {theme === "b" && (
        <img
          className="about-byte"
          src="/laptopbyte.svg"
          alt="Byte with a sticker-covered laptop"
        />
      )}
    </section>
  );
}
export function Public() {
  const { page, theme } = useSite();
  return (
    <>
      {page === "contact" ? (
        <div className="wrap split contact">
          <div>
            <div className="eyebrow">UGAHacks · Athens, GA</div>
            <h1>Contact us</h1>
            <p>Choose a team to see its sample email address.</p>
            {[
              "Event questions",
              "Sponsorships",
              "MyByte support",
              "Experiential learning",
            ].map((team, i) => (
              <details key={team} open={i === 0}>
                <summary>{team}</summary>
                <span>
                  <Mail size={18} />
                  {["hello", "partners", "support", "el"][i]}@ugahacks.example
                </span>
              </details>
            ))}
          </div>
          <Art theme={theme} />
        </div>
      ) : (
        <>
          <Hero />
          <div className="wrap landing">
            <About />
            {theme !== "g" && <History />}
            <Team />
          </div>
        </>
      )}
      <footer>
        <div className="wrap">
          <Go page="">
            <Logo />
          </Go>
          <div>
            <b>Explore</b>
            <Go page="" hash="about">
              About us
            </Go>
            <Go page="" hash="events">
              Events
            </Go>
            <Go page="" hash="team">
              Team
            </Go>
          </div>
          <div>
            <b>Resources</b>
            <Go page="sign-in">MyByte</Go>
            <Go page="el">EL progress</Go>
            <Go page="contact">Contact us</Go>
          </div>
          <div>
            <b>Get involved</b>
            <Go page="register">Register for UGAHacks 12</Go>
            <Go page="contact">Become a sponsor</Go>
          </div>
        </div>
      </footer>
    </>
  );
}
