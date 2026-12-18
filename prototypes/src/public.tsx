import { useData } from "./demo";
import { EventsPage, CreditGuide } from "./partners";
import { useLocation } from "@tanstack/react-router";
import { KIntro } from "./k";
import { LIntro } from "./l";
import { MIntro } from "./m";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Mail,
} from "lucide-react";
import { Archive } from "./archive";
import { Art, Laptop } from "./art";
import { Button } from "./components/ui/button";
import { Go, Logo, useSite } from "./navigation";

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
  return (
    <>
      <Banner />
      <div className="hero">
        <div className="wrap">
          <Laptop theme={theme} />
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
}
function About() {
  return (
    <section id="about">
      <h2>About UGAHacks</h2>
      <div className="story">
        <p>
          UGAHacks is a student-run nonprofit at the University of Georgia.
          Every year, we host a programming sleepover in Athens, Georgia.
        </p>
        <p>
          Two roommates started UGAHacks in 2015 at the Lamar Dodd School of
          Art. Today, hundreds of students join us for 36 hours of workshops,
          project demos and late-night snacks.
        </p>
        <p>
          Beginners can find a mentor at the event. UGA students can track
          eligible workshops and club activities in MyByte.
        </p>
        <Go page="el">
          Explore EL progress <ArrowRight size={16} />
        </Go>
      </div>
      <img
        className="about-byte"
        src="/laptopbyte.svg"
        width="2562"
        height="2246"
        alt="Byte with a sticker-covered laptop"
      />
    </section>
  );
}
function Intro() {
  const { theme } = useSite();
  if (theme === "k") return <KIntro />;
  if (theme === "l") return <LIntro />;
  if (theme === "m" || theme === "n")
    return <MIntro collaborative={theme === "n"} />;
  return (
    <>
      <Hero />
      <div className="wrap landing">
        <About />
      </div>
    </>
  );
}

export function Public() {
  const { page, theme } = useSite();
  const { signedIn } = useData();
  const contactSection = useLocation({
    select: (location) =>
      location.hash === "sponsorships"
        ? 1
        : location.hash === "learning"
          ? 3
          : 0,
  });
  return (
    <>
      {page === "el-credit" ? (
        <CreditGuide />
      ) : page === "events" ? (
        <EventsPage />
      ) : page === "contact" ? (
        <div className="wrap split contact">
          <div>
            <h1>Contact us</h1>
            <p>Choose a team to see its sample email address.</p>
            {[
              "Event questions",
              "Sponsorships",
              "MyByte support",
              "Experiential learning",
            ].map((team, i) => (
              <details
                key={team}
                id={i === 1 ? "sponsorships" : i === 3 ? "learning" : undefined}
                open={i === contactSection}
              >
                <summary>{team}</summary>
                {i === 1 && theme === "n" && (
                  <p>
                    Tell us which event interests you and whether you want to
                    sponsor a challenge, lead a workshop or mentor students.
                  </p>
                )}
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
          <Intro />
          <div className="wrap landing">
            <Archive />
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
            <Go page="events">Events</Go>
            <Go page="" hash={theme === "n" ? "events" : "team"}>
              Organizers
            </Go>
          </div>
          <div>
            <b>Resources</b>
            <Go page={theme === "n" && signedIn ? "dashboard" : "sign-in"}>
              MyByte
            </Go>
            <Go page="el-credit">EL credit</Go>
            <Go page="el">EL progress</Go>
            <Go page="contact">Contact us</Go>
          </div>
          <div>
            <b>Get involved</b>
            <Go page="register">Register for UGAHacks 12</Go>
            {theme === "n" ? (
              <Go page="" hash="sponsors">
                Become a sponsor
              </Go>
            ) : (
              <Go page="contact">Become a sponsor</Go>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
