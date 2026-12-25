import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Go } from "./navigation";
import { Button } from "./components/ui/button";

function Newspaper() {
  return (
    <g stroke="#111" strokeWidth="5" strokeLinejoin="round" fill="white">
      <path d="M133 256 380 312 628 256 589 450H170Z" />
      <path
        d="M140 264 380 314 619 264 579 440H182Z"
        fill="#bbb"
        strokeWidth="2"
      />
      <path d="M148 246 380 306 610 246 581 434H177Z" />
      {[false, true].map((back) => (
        <g
          key={String(back)}
          transform={
            back
              ? "translate(392 318) skewY(-15) skewX(-8)"
              : "translate(164 262) skewY(15) skewX(8)"
          }
        >
          <path d="M0 0H190 M0 46H190 M0 52H190" strokeWidth="3" />
          {back ? (
            <text
              x="94"
              y="35"
              fontFamily="Georgia,serif"
              fontSize="30"
              fontWeight="bold"
              textAnchor="middle"
              letterSpacing="-2"
              fill="#111"
              stroke="none"
            >
              The Daily Byte
            </text>
          ) : (
            <g fill="#111" stroke="none">
              {Array.from({ length: 18 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 4}
                  y="10"
                  width={i % 3 === 1 ? 3 : 1.5}
                  height="25"
                />
              ))}
              <path d="M84 11H190V16H84ZM84 21H190V25H84ZM84 31H168V35H84Z" />
            </g>
          )}
          {[0, 67, 134].map((x) => (
            <g key={x} transform={`translate(${x} 65)`} strokeWidth="3">
              {Array.from({ length: 15 }, (_, i) => (
                <path key={i} d={`M0 ${i * 8}h${i % 5 === 4 ? 38 : 55}`} />
              ))}
            </g>
          ))}
        </g>
      ))}
      <path d="M380 306V420" strokeWidth="3" />
      <path d="M147 323c-26-10-47 18-30 42 16 22 67 32 81 9 13-19-1-26-11-32 3-16-25-29-40-19Z M613 323c26-10 47 18 30 42-16 22-67 32-81 9-13-19 1-26 11-32-3-16 25-29 40-19Z" />
      <path
        d="M147 323q-10 3-11 13M187 342q-13-4-20 7M613 323q10 3 11 13M573 342q13-4 20 7"
        strokeLinecap="round"
      />
    </g>
  );
}

export function KArt() {
  return (
    <div className="k-print" aria-hidden="true">
      <svg
        viewBox="0 0 760 400"
        preserveAspectRatio="xMidYMax meet"
        fill="none"
      >
        {[
          [120, 132, 1],
          [202, 67, 0.5],
          [640, 196, 0.7],
          [586, 69, 0.8],
          [711, 294, 0.45],
          [52, 244, 0.4],
        ].map(([x, y, s]) => (
          <path
            key={x}
            fill="white"
            transform={`translate(${x} ${y}) scale(${s}) rotate(10)`}
            d="M0-46Q4-3 38 0Q4 4 0 46Q-5 4-38 0Q-4-3 0-46"
          />
        ))}
        <image href="/byte-12.png" x="195" y="-48" width="370" height="370" />
        <Newspaper />
      </svg>
    </div>
  );
}

export function KIntro() {
  return (
    <div className="wrap k-edition">
      <section className="hero">
        <h1>
          Boot up <em>your dreams.</em>
        </h1>
        <div className="k-lead">
          <KArt />
          <div className="k-notice">
            <h2>UGAHacks 12</h2>
            <p>
              Bring a laptop to our 36-hour programming sleepover. Find a team
              on campus and build your first project together.
            </p>
            <div className="event-meta">
              <span>
                <CalendarDays />
                February 5 to 7, 2027
              </span>
              <span>
                <MapPin />
                Tate Student Center
              </span>
            </div>
            <div className="actions">
              <Button asChild>
                <Go page="register" className="announcement">
                  Register for UGAHacks 12 <ArrowUpRight />
                </Go>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section id="about">
        <h2>About UGAHacks</h2>
        <p>
          Two roommates started UGAHacks in 2015 at the Lamar Dodd School of Art
          in Athens. Today, students run the nonprofit at the University of
          Georgia.
        </p>
        <p>
          Hundreds of students join us each year for workshops, project demos
          and late-night snacks. If you need help, ask a mentor at the event.
        </p>
        <div>
          <p>
            UGA students can track their eligible workshops and club activities
            in MyByte.
          </p>
          <Go page="el">
            Explore EL progress <ArrowRight size={16} />
          </Go>
        </div>
      </section>
    </div>
  );
}
