import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "./components/ui/button";
import { Go } from "./navigation";

function Sky() {
  return <div className="arcade-sky" aria-hidden="true" />;
}

export function LArt() {
  return (
    <>
      <Sky />
      <img className="arcade-logo" src="/l/title.svg" alt="" />
      <img className="arcade-byte" src="/l/byte.svg" alt="" />
    </>
  );
}

function Jump() {
  const [jumps, setJumps] = useState(0);
  return (
    <button
      type="button"
      className="arcade-byte"
      aria-label="Make Byte jump"
      onClick={() => setJumps((count) => count + 1)}
    >
      <svg viewBox="0 0 11 10" aria-hidden="true">
        <path
          fill="#ff5168"
          d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1z"
        />
        <path fill="#fff" d="M2 1h2v1H2zm-1 1h1v2H1z" />
      </svg>
      <img key={jumps} src="/l/byte.svg" alt="" />
      <span aria-live="polite">
        {jumps > 0 && jumps + (jumps === 1 ? " jump" : " jumps")}
      </span>
    </button>
  );
}

export function LIntro() {
  return (
    <>
      <div className="arcade-screen">
        <Sky />
        <h1>
          <img
            className="arcade-logo"
            src="/l/title.svg"
            width="780"
            height="120"
            alt="UGAHacks 12"
          />
        </h1>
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
            <Go className="announcement" page="register">
              Register for UGAHacks 12
            </Go>
          </Button>
          <Go page="" hash="about">
            Learn more about UGAHacks
          </Go>
        </div>
        <Jump />
      </div>
      <div className="wrap landing">
        <section id="about">
          <h2>About UGAHacks</h2>
          <div className="story">
            <p>
              UGAHacks is a student-run nonprofit at the University of Georgia.
              Two roommates started our annual programming sleepover in Athens
              in 2015.
            </p>
            <p>
              Now hundreds of students spend 36 hours together building
              projects, trying workshops and sharing late-night snacks. New to
              hacking? Find a mentor at the event.
            </p>
            <Go page="el">
              Explore EL progress <ArrowRight size={16} />
            </Go>
          </div>
        </section>
      </div>
    </>
  );
}
