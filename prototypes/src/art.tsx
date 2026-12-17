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
function Keys() {
  return (
    <svg
      viewBox="0 0 600 400"
      aria-hidden="true"
      stroke="#171717"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      {["U", "G", "A"].map((letter, i) => (
        <g
          key={letter}
          transform={`translate(${138 + i * 162} ${253 - i * 75})`}
        >
          <path fill="#171717" d="M-105 47 0-9 109 43 112 63 6 121-105 72Z" />
          <path fill="#bbbcb7" d="M-86-11-105 38v17L1 108 106 53V38L86-11Z" />
          <path fill="#747573" d="M0 38 86-11 106 38V53L1 108Z" />
          <path
            fill={i === 1 ? "#181818" : "#fffef3"}
            d="M-85-22 0-65 86-22V-6Q86-1 80 3L7 43Q0 46-7 43L-80 4Q-86 0-86-6Z"
          />
          <path
            fill={i === 1 ? "#3c3c3b" : "#fffef3"}
            d="M-78-27-6-67Q0-70 6-67L80-30Q94-22 80-15L7 25Q0 28-7 25L-79-12Q-94-20-78-27Z"
          />
          <text
            y="18"
            x="0"
            transform="matrix(.94 -.51 .9 .47 0 -19)"
            stroke="none"
            fill={i === 1 ? "#fffef3" : "#171717"}
            fontFamily="Geist, sans-serif"
            fontSize="68"
            fontWeight="850"
            textAnchor="middle"
          >
            {letter}
          </text>
        </g>
      ))}
      <path
        fill="none"
        stroke="#fffdf4"
        strokeWidth="6"
        d="M65 121 204 49l-17 53m17-53-65-9M535 273l-139 72 17-53m-17 53 65 9"
      />
    </svg>
  );
}
export function Art({ theme }: { theme: string }) {
  return (
    <div className={"art art-" + theme} aria-hidden="true">
      {theme === "a" && <Orbit />}
      {theme === "b" && <img src="/laptop.svg" alt="" />}
      {theme === "e" && <Keys />}
      {theme === "f" && <img src="/postcard.png" alt="" />}
      {theme === "g" && (
        <div className="console-type">
          <span>
            UGA<span>_</span>
          </span>
          <span>HACKS</span>
        </div>
      )}
    </div>
  );
}
