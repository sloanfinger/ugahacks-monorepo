import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { StudioInvitation, StudioSections } from "./n-home";
import { useState } from "react";
import {
  ByteLayer,
  Cursor,
  MotionButton,
  PenCursor,
  sketchArrow,
  penStroke,
} from "./n";
import { Button } from "./components/ui/button";
import { Go } from "./navigation";

function Illustrator() {
  return (
    <svg
      className="m-illustrator"
      viewBox="0 0 324 314"
      aria-hidden="true"
      fill="none"
      stroke="#101010"
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-10 155 154)">
        <path
          d="M53 168C6 78 50 25 104 88C128 81 180 82 204 88C242 32 303 69 255 165C275 243 227 276 154 276S34 244 53 168Z"
          stroke="white"
          strokeWidth="20"
          fill="white"
        />
        <path
          d="M53 168C6 78 50 25 104 88C128 81 180 82 204 88C242 32 303 69 255 165C275 243 227 276 154 276S34 244 53 168Z"
          fill="white"
        />
        <path
          d="M56 168C10 78 52 30 103 91Q142 84 153 88L153 188Q110 212 57 225Q45 196 56 168"
          fill="#666568"
          stroke="none"
        />
        <path
          d="M68 143C42 83 59 69 90 109ZM241 143C265 83 249 69 219 109Z"
          fill="#f7c8ca"
          stroke="none"
        />
        <path d="M93 171Q103 158 114 171M82 163L76 159M84 173L76 173" />
        <ellipse cx="200" cy="169" rx="6" ry="8" fill="#101010" />
        <g stroke="#f7a6a6" strokeWidth="4">
          <path d="M83 182L79 189M94 182L90 189M218 182L214 189M229 182L225 189" />
        </g>
        <g transform="translate(70 214) rotate(8)">
          <path
            d="M0 0H185L216 11 185 22H0Q-12 11 0 0Z"
            fill="white"
            stroke="white"
            strokeWidth="15"
          />
          <path d="M0 0H185L216 11 185 22H0Q-12 11 0 0Z" fill="#ba0c2f" />
          <path
            d="M15 0H32V22H15ZM185 0L216 11 185 22Q179 16 185 11Q179 6 185 0Z"
            fill="white"
          />
          <path d="M205 9L214 11 205 14Z" fill="#101010" />
        </g>
        <path
          d="M153 187C122 180 92 206 109 220C124 232 146 225 153 211C155 228 197 236 204 213C208 198 177 181 153 187Z"
          fill="white"
          stroke="none"
        />
        <path d="M106 208C105 230 147 233 153 211V202M153 211C156 232 201 232 204 211" />
        <path
          d="M136 191C135 183 171 182 170 191Q153 214 136 191Z"
          fill="#101010"
        />
        <path d="M121 206h.1m8 6h.1m48-6h.1m8 6h.1" />
        <g transform="rotate(19 171 74)">
          <path
            d="M73 103C20 53 129 39 161 38L173 17 191 22 186 37C250 34 291 62 232 104Q157 87 73 103Z"
            fill="white"
            stroke="white"
            strokeWidth="20"
          />
          <path
            d="M73 103C20 53 129 39 161 38L173 17 191 22 186 37C250 34 291 62 232 104Q157 87 73 103Z"
            fill="#ba0c2f"
          />
          <path
            d="M78 105Q149 85 226 103L232 88Q160 69 72 90Z"
            fill="#95102d"
          />
          <path
            d="M89 71Q98 63 117 59M128 56l4-1"
            stroke="white"
            strokeWidth="4"
          />
        </g>
      </g>
    </svg>
  );
}

function Sketch({ collaborative = false }: { collaborative?: boolean }) {
  return (
    <svg
      className="m-sketch"
      viewBox="0 0 320 326"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(211 75) rotate(17)" stroke="#fff" strokeWidth="3">
        <path d="M0-61 58-30V39L0 70-58 39V-30Z" fill="#ba0c2f" />
        <path d="M-58 -30L0 1 58-30M0 1V70" />
        <path
          d="M-58 39L0 8 58 39M0 8V-61"
          strokeDasharray="4 6"
          opacity=".8"
        />
      </g>
      <path
        className="sketch-line"
        pathLength="1"
        d={collaborative ? penStroke : sketchArrow}
        stroke="white"
        strokeWidth="4"
      />
      <g
        transform="translate(146 206) rotate(43)"
        stroke="#121212"
        strokeWidth="4"
      >
        <path
          d="M0 0 -21-40V-167Q-21-176 -14-176H14Q21-176 21-167V-40Z"
          fill="white"
          stroke="white"
          strokeWidth="13"
        />
        <path
          d="M0 0 -21-40V-167Q-21-176 -14-176H14Q21-176 21-167V-40Z"
          fill="#ba0c2f"
        />
        <path
          d="M-21-151H21V-135H-21ZM0 0 -21-40Q-10-52 0-40Q10-52 21-40Z"
          fill="white"
        />
        <path d="M0 -40V-135M-7-14H7L0 0Z" fill="#101010" />
        <path d="M-11-118V-63" stroke="white" />
      </g>
      <path
        d="M76 42Q80 76 110 82Q80 88 76 118Q70 88 41 82Q70 76 76 42Z"
        fill="white"
      />
      <path
        d="M18 98Q21 115 38 118Q21 122 18 139Q14 122 0 118Q14 115 18 98Z"
        fill="#ba0c2f"
      />
      {collaborative && <PenCursor />}
    </svg>
  );
}

export function MArt() {
  return (
    <>
      <Illustrator />
      <Sketch />
    </>
  );
}

export function MIntro({ collaborative }: { collaborative: boolean }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className="m-canvas" data-paused={paused}>
        <div className="wrap">
          <div className="m-lettering">
            {collaborative ? <ByteLayer /> : <Illustrator />}
            <h1>
              {collaborative ? "Boot Up Your" : "Make it"} <br />
              <span>
                {collaborative ? "Dreams." : "together."}
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                {collaborative && <Cursor name="Kai" />}
              </span>
            </h1>
            <Sketch collaborative={collaborative} />
          </div>
          {collaborative ? (
            <StudioInvitation />
          ) : (
            <>
              <p>A 36-hour hackathon at the University of Georgia</p>
              <div className="event-meta">
                <span>
                  <CalendarDays /> Feb 5 to 7, 2027
                </span>
                <span>
                  <MapPin /> Tate Student Center
                </span>
              </div>
              <div className="actions">
                <Button asChild>
                  <Go className="announcement" page="register">
                    Register for UGAHacks 12 <ArrowUpRight />
                  </Go>
                </Button>
                <Go page="" hash="about">
                  Learn more about UGAHacks <ArrowDown size={17} />
                </Go>
              </div>
            </>
          )}
        </div>
        {collaborative && (
          <MotionButton paused={paused} onClick={() => setPaused(!paused)} />
        )}
      </div>
      {collaborative ? (
        <StudioSections />
      ) : (
        <section id="about">
          <div className="wrap">
            <h2>About UGAHacks</h2>
            <p>
              Two roommates organized our first programming sleepover in 2015.
              Today, our student-run nonprofit brings hundreds of students to
              Athens, Georgia, each year.
            </p>
            <div>
              <p>
                Meet a mentor, try a workshop and build a project with friends.
                UGA students can track eligible workshops and club activities in
                MyByte.
              </p>
              <Go page="el">
                Explore EL progress <ArrowRight size={16} />
              </Go>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
