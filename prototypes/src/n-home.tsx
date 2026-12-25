import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Go } from "./navigation";
import { academicYears, events, venue } from "./events";
import { useControls } from "./demo";

export function StudioInvitation() {
  return (
    <>
      <p className="studio-mission">
        Student-run hackathons, CADathons and Makeathons at the University of
        Georgia.
      </p>
      <div className="actions">
        <Button asChild>
          <Go className="announcement" page="register">
            Register for UGAHacks 12 <ArrowUpRight />
          </Go>
        </Button>
        <Button asChild variant="outline">
          <Go page="" hash="sponsors">
            Become a sponsor <ArrowDown size={17} />
          </Go>
        </Button>
      </div>
    </>
  );
}

function FeaturedWeekend() {
  return (
    <section className="case-file" aria-label="UGAHacks 12">
      <div className="wrap">
        <div className="case-art">
          <img
            src="/archive/hacks12.webp"
            alt="Detective Byte beside the UGAHacks 12 chalkboard"
          />
        </div>
        <div>
          <h2>Every case needs a team.</h2>
          <div className="event-meta">
            <span>
              <CalendarDays />
              February 5 to 7, 2027
            </span>
            <span>
              <MapPin />
              {venue("n")}
            </span>
          </div>
          <p>
            Join Detective Byte for UGAHacks 12. Bring an idea or find one here.
            Meet teammates on Friday, build with a mentor and demo your project
            on Sunday.
          </p>
          <p>
            Undergraduate and graduate students of all skill levels can join.
            Come solo or bring a team of up to four.
          </p>
          <Button asChild>
            <Go page="register">
              Register now <ArrowRight />
            </Go>
          </Button>
        </div>
      </div>
    </section>
  );
}

const programs = [
  {
    name: "Hackathons",
    event: "hacks11",
    description:
      "Turn an idea into working software over a weekend. Find a mentor at a workshop and show your project to the judges.",
  },
  {
    name: "CADathons",
    event: "cadathon",
    description:
      "Take on an engineering challenge with your team. Use computer-aided design software to build a 3D model of your solution.",
  },
  {
    name: "Makeathons",
    event: "make3",
    description:
      "Try a new tool at the UGA Makerspace. During Make Week, students built bridges, programmed Arduinos and watched robots compete.",
  },
] as const;

function Programs() {
  const [, chooseYear] = useControls().academicYear;
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="studio-story">
          <h2 id="about-title">About UGAHacks</h2>
          <p>
            Two roommates started our annual programming sleepover in Athens in
            2015. Today, our student-run nonprofit brings hundreds of students,
            mentors and sponsors together to build projects throughout the year.
          </p>
        </div>
        <div className="programs">
          {programs.map((program) => {
            const event = events.find((item) => item.id === program.event);
            if (!event) return null;
            const index = academicYears.findIndex(
              (year) => year.team === event.team,
            );
            return (
              <article key={program.event}>
                <img
                  src={"/archive/" + event.mark + ".webp"}
                  alt=""
                  width="96"
                  height="96"
                />
                <h3>{program.name}</h3>
                <p>{program.description}</p>
                <Go page="" hash="events" onClick={() => chooseYear(index)}>
                  {event.id === "make3"
                    ? "Explore Make Week"
                    : "Explore " + event.name}
                  <ArrowDown size={16} />
                </Go>
              </article>
            );
          })}
        </div>
        <div className="studio-el">
          <div>
            <h3>Between our events</h3>
            <p>
              Join a workshop with a campus club or a community group in Athens.
            </p>
          </div>
          <div>
            <Go page="events" hash="partners">
              Browse partner events <ArrowRight size={16} />
            </Go>
            <Go page="el-credit">
              How EL credit works <ArrowRight size={16} />
            </Go>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sponsors() {
  return (
    <section id="sponsors" aria-labelledby="sponsors-title">
      <div className="wrap">
        <div>
          <h2 id="sponsors-title">Sponsor UGAHacks</h2>
          <p>
            Meet students as they build. Your engineers can lead a workshop,
            mentor a team or bring a challenge for students to solve at a
            hackathon, CADathon or Makeathon.
          </p>
          <Button asChild>
            <Go page="contact" hash="sponsorships">
              Talk to our sponsorship team <ArrowRight />
            </Go>
          </Button>
        </div>
        <div className="sponsor-recap">
          <h3>UGAHacks 11 in numbers</h3>
          <dl>
            <div>
              <dt>Hackers</dt>
              <dd>500+</dd>
            </div>
            <div>
              <dt>Schools</dt>
              <dd>16</dd>
            </div>
            <div>
              <dt>Projects</dt>
              <dd>151</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function StudioSections() {
  return (
    <>
      <FeaturedWeekend />
      <Programs />
      <Sponsors />
    </>
  );
}
