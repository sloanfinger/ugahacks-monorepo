import { useId } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Orbit() {
  const id = useId();
  return (
    <svg viewBox="0 0 600 400" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#fb3949" stopOpacity=".72" />
          <stop offset="1" stopColor="#c01128" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="300" cy="218" rx="295" ry="196" fill={"url(#" + id + ")"} />
      {range(83).map((i) => (
        <circle
          key={i}
          cx={(i * 193) % 590}
          cy={((i * i * 27) % 356) + 3}
          r={(i % 3) * 0.45 + 0.55}
          fill={i % 3 ? "#fff" : "#ff576e"}
          opacity=".73"
        />
      ))}
      <g fill="none" stroke="#ff4056" strokeWidth="1.4">
        {range(23).map((i) => (
          <path
            key={i}
            d={`M-30 ${182 + i * 10} C125 ${410 - i * 5} 200 ${135 + i * 20} 355 ${265 + i * 6} S570 ${180 + i * 13} 650 ${145 + i * 9}`}
            opacity={0.82 - i * 0.031}
          />
        ))}
        <ellipse
          cx="300"
          cy="193"
          rx="224"
          ry="92"
          transform="rotate(-24 300 193)"
          opacity=".74"
        />
        <ellipse
          cx="300"
          cy="193"
          rx="220"
          ry="92"
          transform="rotate(23 300 193)"
          opacity=".4"
        />
      </g>
      {[
        [112, 104],
        [477, 169],
        [375, 40],
        [78, 217],
        [515, 83],
      ].map(([x, y], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${i % 2 ? 1.1 : 0.7})`}
          fill={i % 2 ? "#ff495d" : "white"}
          d="M0-19Q2-2 17 0Q2 2 0 19Q-2 2-17 0Q-2-2 0-19"
        />
      ))}
      <image href="/laptopbyte.svg" width="333" height="296" x="134" y="48" />
    </svg>
  );
}
function Sticker() {
  return (
    <svg
      viewBox="0 0 600 400"
      aria-hidden="true"
      stroke="#171621"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="rotate(-9 300 200)">
        <path
          d="M78 165 163 145 122 49 232 91 262 9 317 82 434 16 421 111 528 97 474 183 572 236 445 254 477 355 365 308 316 390 260 315 153 371 177 270 54 275 129 218Z"
          fill="#171621"
          transform="translate(6 9)"
        />
        <path
          d="M78 165 163 145 122 49 232 91 262 9 317 82 434 16 421 111 528 97 474 183 572 236 445 254 477 355 365 308 316 390 260 315 153 371 177 270 54 275 129 218Z"
          fill="#ffdb47"
        />
        <image href="/byte.svg" width="292" x="154" y="78" height="248" />
      </g>
      <g transform="translate(40 57) rotate(-13)">
        <rect width="110" height="68" rx="16" fill="#171621" x="4" y="6" />
        <rect width="110" height="68" rx="16" fill="#ff8dad" />
        <path
          d="m33 20-16 14 16 14m44-28 16 14-16 14M62 14 48 54"
          fill="none"
        />
      </g>
      <path
        d="M458 246v90l24-21 21 38 23-13-22-36 32-4Z"
        fill="#fff"
        transform="rotate(-8 458 246)"
      />
      <path
        d="m506 20 9 35 35 9-35 9-9 35-9-35-35-9 35-9ZM95 275l7 29 27 8-27 7-7 29-8-29-26-7 26-8Z"
        fill="#fff"
      />
      <path
        d="m40 188 20 9m-16 26 18-7m490-59-16 19m41 11-24 6"
        fill="none"
        strokeWidth="9"
      />
    </svg>
  );
}
function Arch() {
  const id = useId();
  return (
    <svg viewBox="0 0 600 400" aria-hidden="true" fill="currentColor">
      <defs>
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 1H4" stroke="#f9eedb" strokeWidth=".85" />
        </pattern>
      </defs>
      <circle cx="305" cy="200" r="166" fill="#e46248" />
      <circle cx="305" cy="200" r="166" fill={"url(#" + id + ")"} />
      {range(2).map((side) => (
        <g key={side} transform={side ? "translate(600 40) scale(-1 .9)" : ""}>
          {range(6).map((i) => (
            <g
              key={i}
              transform={`translate(${i * 29 - 8} ${125 + ((i * 41) % 97)}) scale(${1 - i * 0.09})`}
            >
              <path d="M-7 300 0 86-64 27 0 76 14 0 10 98 55 32 9 124 13 300Z" />
              {range(80).map((n) => (
                <circle
                  key={n}
                  cx={Math.sin(n * 5) * ((n * 17) % 90)}
                  cy={Math.cos(n * 9) * (n % 60) + 25}
                  r={(n % 14) + 5}
                />
              ))}
            </g>
          ))}
          <path d="M0 278h115l28 31 63 16 36 45H0Z" />
          {range(18).map((i) => (
            <path key={i} d={`M${i * 12} 335v-44l3-8 3 8v44Z`} />
          ))}
          <path d="M0 300h207v5H0Z" />
        </g>
      ))}
      <path d="M0 330H600V400H0Z" />
      <path d="M200 152V106Q300-12 400 106V152H384V112Q300 8 216 112V152Z" />
      <path d="M198 122Q300 98 402 122V139Q300 116 198 139Z" />
      <path
        d="M208 124Q300 105 392 124"
        fill="none"
        stroke="#f7edd8"
        strokeDasharray="2 4"
        strokeWidth="5"
      />
      <path
        d="M214 96Q300-12 386 96M220 119 257 65 300 118 343 65 380 120M254 119 300 43 346 119M207 154H393"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      {[209, 300, 391].map((x) => (
        <g key={x} transform={"translate(" + x + " 0)"}>
          <path d="M-19 141H19V154H14V165H10L13 306H17V318H20V340H-20V318H-17V306H-13L-10 165H-14V154H-19Z" />
          <path
            d="M-6 168-9 302M-2 168-4 302M-15 150H15M-15 314H15"
            stroke="#f7edd8"
            strokeWidth="1.7"
          />
        </g>
      ))}
      {range(6).map((i) => (
        <path
          key={i}
          d={`M${184 - i * 24} ${341 + i * 10}h${232 + i * 48}`}
          stroke="#f7edd8"
          strokeWidth="3"
        />
      ))}
      <path d="M100 60q14-5 24 5 6-14 20-13-14 4-18 20Zm45-26q8-4 15 2 3-7 12-9-7 4-11 14Zm282 36q16-5 26 7 5-12 19-13-10 4-18 20Z" />
    </svg>
  );
}
export function Art({ theme }: { theme: string }) {
  return (
    <div className={"art art-" + theme} aria-hidden="true">
      {theme === "a" ? <Orbit /> : theme === "b" ? <Sticker /> : <Arch />}
    </div>
  );
}
