export function Art({ theme }: { theme: string }) {
  return (
    <div className={"art art-" + theme} aria-hidden="true">
      {theme === "a" && <img src="/laptopbyte.svg" alt="" />}
      {theme !== "a" && <Laptop theme={theme} decorative />}
    </div>
  );
}

export function Laptop({
  theme,
  decorative = false,
}: {
  theme: string;
  decorative?: boolean;
}) {
  return (
    <div className="campus-laptop">
      <img
        width="600"
        height="600"
        src="/laptop.svg"
        alt={decorative ? "" : "The Georgia campus inside a laptop"}
      />
      {theme === "b" && <Keycaps />}
      {theme === "h" && <Stamp />}
      {theme === "i" && <Track />}
      {theme === "j" && <Orbit />}
    </div>
  );
}

function Track() {
  const path =
    "M-85 158C-4 164 5 56 98 56H268Q344 56 384 133L483 334Q538 469 414 469H285C134 469 188 620 -63 591";
  return (
    <div className="track" aria-hidden="true">
      <svg viewBox="0 0 540 540" fill="none">
        <path d={path} stroke="#303030" strokeWidth="52" />
        <path
          d={path}
          stroke="#fff"
          strokeOpacity=".68"
          strokeWidth="3"
          strokeDasharray="14 13"
        />
      </svg>
      <img src="/archive/racecar.webp" alt="" />
      <img src="/archive/byte-cad.webp" alt="" />
    </div>
  );
}
function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 540 540" fill="none">
        <g transform="rotate(-34 270 270)">
          <ellipse
            cx="270"
            cy="270"
            rx="305"
            ry="142"
            stroke="#ffffff77"
            strokeWidth="1.5"
          />
          <ellipse
            cx="270"
            cy="270"
            rx="340"
            ry="179"
            stroke="#ba0c2f"
            strokeWidth="2"
            strokeDasharray="4 7"
          />
          <circle cx="564" cy="308" r="9" fill="#ba0c2f" />
          <circle cx="71" cy="377" r="7" fill="#fff" />
        </g>
        <path
          d="M24 161 76 72 143 89 174 26"
          stroke="#ffffff60"
          strokeWidth="2"
        />
        {[
          [24, 161],
          [76, 72],
          [143, 89],
          [174, 26],
          [390, 459],
          [512, 339],
          [241, 503],
          [347, 39],
          [488, 418],
        ].map(([x, y], i) => (
          <path
            key={i}
            d="M0 -19 Q2 -2 15 0 Q2 2 0 19 Q-2 2 -15 0 Q-2 -2 0 -19"
            transform={`translate(${x} ${y}) scale(${i % 3 === 1 ? 1.25 : 0.56})`}
            fill={i % 3 === 1 ? "#e21e43" : "white"}
          />
        ))}
      </svg>
      <img src="/archive/byte5.webp" alt="" />
    </div>
  );
}

function Keycap({ red = false }: { red?: boolean }) {
  return (
    <g stroke="#171717" strokeWidth="4" strokeLinejoin="round">
      <path
        fill={red ? "#790622" : "#bcbabd"}
        d="M-86-11-105 38v17L1 108 106 53V38L86-11Z"
      />
      <path
        fill={red ? "#53061a" : "#818185"}
        d="M0 38 86-11 106 38V53L1 108Z"
      />
      <path
        fill={red ? "#ba0c2f" : "#fffef3"}
        d="M-85-22 0-65 86-22V-6Q86-1 80 3L7 43Q0 46-7 43L-80 4Q-86 0-86-6Z"
      />
      <path
        fill={red ? "#dc133a" : "white"}
        d="M-78-27-6-67Q0-70 6-67L80-30Q94-22 80-15L7 25Q0 28-7 25L-79-12Q-94-20-78-27Z"
      />
      <g
        transform="matrix(.94 -.51 .9 .47 0 -19)"
        fill="none"
        stroke={red ? "white" : "#1b1717"}
        strokeWidth="9"
        strokeLinecap="round"
      >
        {red ? (
          <path d="M27 -20V9H-29M-12-10L-31 9l19 19" />
        ) : (
          <path d="M-23 -18L-43 0l20 17M11 -25L-11 25M23 -18L43 0 23 17" />
        )}
      </g>
    </g>
  );
}

function Keycaps() {
  return (
    <svg className="keycaps" viewBox="0 0 540 500" aria-hidden="true">
      <g transform="translate(88 61) rotate(-14) scale(.45)">
        <Keycap />
      </g>
      <g transform="translate(439 414) rotate(13) scale(.5)">
        <Keycap red />
      </g>
      <path
        d="M425 80l7-30m10 38 22-23m-12 38 26-6M71 385l-6 23m-7-31-20 16m13-31-24 3"
        fill="none"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {[
        [35, 174],
        [199, 43],
        [483, 218],
        [318, 458],
        [147, 449],
        [378, 128],
      ].map(([x, y], i) => (
        <path
          key={i}
          fill={i % 2 ? "white" : "#dc133a"}
          transform={`translate(${x} ${y}) scale(${i % 2 ? 0.52 : 1})`}
          d="M-4-18h8v10h4v4h10v8H8v4H4v10h-8V8h-4V4h-10v-8h10v-4h4Z"
        />
      ))}
    </svg>
  );
}

function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <img src="/byte-12.png" alt="" />
      <svg
        viewBox="0 0 180 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="42" cy="40" r="38" />
        <circle cx="42" cy="40" r="32" />
        {[18, 28, 38, 48, 58].map((y) => (
          <path key={y} d={`M77 ${y}q16 -8 32 0t32 0t32 0`} />
        ))}
        <text x="42" y="36">
          ATHENS
        </text>
        <text x="42" y="53">
          GA
        </text>
      </svg>
    </div>
  );
}
