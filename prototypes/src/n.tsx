import { Pause, Play } from "lucide-react";

const pointer = "M2 2 23 13 13 15 9 25Z";
const curve = "M225 144C314 226 62 311 64 230C66 156 267 212 185 281";
export const sketchArrow = curve + "L168 292M174 269L165 295 193 295";
export const penStroke = curve + "L165 295 174 269 165 295 193 295";

export function Cursor({ name }: { name: "Kai" | "Mina" }) {
  return (
    <span className="studio-cursor" aria-hidden="true">
      <svg viewBox="0 0 26 28" fill="currentColor">
        <path
          d={pointer}
          stroke="white"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      <b>{name}</b>
    </span>
  );
}

const words = ["Create.", "Inspire.", "Code."];

export function StudioTitle() {
  return (
    <h1 aria-label={"Boot Up Your Dreams. " + words.join(" ")}>
      Boot Up Your Dreams. <br />
      <span aria-hidden="true">
        <i />
        <i />
        {words.map((word) => (
          <span className="studio-word" key={word}>
            {Array.from(word, (letter, index) => (
              <span
                key={index}
                style={{
                  animationDelay: `calc(var(--start) + ${index * 100}ms)`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
        <Cursor name="Kai" />
      </span>
    </h1>
  );
}

export function ByteLayer() {
  return (
    <div className="byte-layer" aria-hidden="true">
      <img src="/laptopbyte.svg" width="2562" height="2246" alt="" />
      <Cursor name="Mina" />
    </div>
  );
}

// The pointer follows the same curve as the ink in the sketch's coordinate system.
export function PenCursor() {
  return (
    <g
      className="pen-cursor"
      style={{ offsetPath: 'path("' + penStroke + '")' }}
    >
      <g fill="#63e3c0" stroke="none">
        <path d={pointer} stroke="white" strokeWidth="1.8" />
        <rect x="18" y="20" rx="6" width="50" height="31" />
        <text
          x="43"
          y="41"
          fill="#101010"
          textAnchor="middle"
          fontFamily="Geist, sans-serif"
          fontWeight="680"
          fontSize="17"
        >
          Jo
        </text>
      </g>
    </g>
  );
}

export function NArt() {
  return (
    <>
      <ByteLayer />
      <Cursor name="Kai" />
    </>
  );
}

export function MotionButton({
  paused,
  onClick,
}: {
  paused: boolean;
  onClick: () => void;
}) {
  const Icon = paused ? Play : Pause;
  const label = paused ? "Resume hero animation" : "Pause hero animation";
  return (
    <button
      type="button"
      className="motion-control"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Icon size={15} fill="currentColor" />
    </button>
  );
}
