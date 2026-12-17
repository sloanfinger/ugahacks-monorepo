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
export function Art({ theme }: { theme: string }) {
  return (
    <div className={"art art-" + theme} aria-hidden="true">
      {theme === "a" && <Orbit />}
      {theme === "b" && <img src="/laptop.svg" alt="" />}
    </div>
  );
}
