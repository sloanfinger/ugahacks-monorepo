export function Art({ theme }: { theme: string }) {
  return (
    <div className={"art art-" + theme} aria-hidden="true">
      {theme === "a" && <img src="/laptopbyte.svg" alt="" />}
      {theme === "b" && (
        <>
          <img src="/laptop.svg" alt="" />
          <Keycaps />
        </>
      )}
      {theme === "h" && <img src="/postcard.png" alt="" />}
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

export function Keycaps() {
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

export function Stamp() {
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
