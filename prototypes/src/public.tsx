import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Mail,
} from "lucide-react";
import { Art } from "./art";
import { Button } from "./components/ui/button";
import { Go, Logo, useSite } from "./navigation";

const events = [
  ["Jan 21", "Hardware night", "Try a sensor kit with the Robotics Club."],
  [
    "Jan 28",
    "Pitch practice",
    "Bring a project idea and get feedback before the hackathon.",
  ],
  [
    "Feb 5",
    "UGAHacks 12",
    "Spend the weekend building a project at the University of Georgia.",
  ],
];
const teams = [
  ["Logistics", "Sam Lane", "Plans meals, rooms and check-in."],
  ["Design", "Kit Rose", "Draws Byte and designs our event sites."],
  ["Technology", "Leo Brook", "Builds MyByte and supports hackers."],
  ["Outreach", "Jules Dale", "Connects students with mentors and sponsors."],
];
function Hero() {
  const { theme } = useSite();
  return (
    <>
      <Go page="register" className="announcement">
        UGAHacks 12 registration is open <ArrowRight size={17} />
      </Go>
      <div className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">University of Georgia · Athens, GA</div>
            <h1>
              {theme === "a" ? (
                <>
                  Boot up your
                  <br />
                  dreams.
                  <br />
                  <em>Code.</em>
                </>
              ) : theme === "b" ? (
                <>
                  Make it
                  <br />
                  <em>at UGA.</em>
                </>
              ) : (
                <>
                  A weekend
                  <br />
                  of <em>making.</em>
                </>
              )}
            </h1>
            <p>
              Join UGAHacks for 36 hours of coding, workshops and late-night
              snacks. Beginners welcome.
            </p>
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
            <div className="actions">
              <Button asChild>
                <Go page="register">
                  Register for UGAHacks 12 <ArrowUpRight />
                </Go>
              </Button>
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
            <section id="about">
              <div>
                <div className="eyebrow">About us</div>
                <h2>Students run the show.</h2>
              </div>
              <div>
                <p>
                  UGAHacks is a student-run nonprofit in Athens, Georgia. Since
                  2015, we've hosted an annual hackathon where students build
                  their first app, try hardware and meet other makers.
                </p>
                <p>
                  Our workshops run all year. UGA students can track eligible
                  activities for Experiential Learning in MyByte.
                </p>
                <Go page="el">
                  Explore EL progress <ArrowRight size={16} />
                </Go>
              </div>
            </section>
            <section id="events">
              <h2>Upcoming events</h2>
              <div>
                {events.map(([date, title, text]) => (
                  <div className="event-row" key={date}>
                    <b>{date}</b>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
                <Go page="register">
                  Register for UGAHacks 12 <ArrowRight size={16} />
                </Go>
              </div>
            </section>
            <section id="team">
              <h2>Meet the team</h2>
              <div className="teams">
                {teams.map(([group, name, job]) => (
                  <div key={name}>
                    <div className="eyebrow">{group}</div>
                    <h3>{name}</h3>
                    <p>{job}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}
      <footer>
        <div className="wrap">
          <Go page="">
            <Logo />
          </Go>
          <Go page="contact">Contact us</Go>
          <Go page="sign-in">MyByte</Go>
          <Go page="el">EL progress</Go>
        </div>
      </footer>
    </>
  );
}
