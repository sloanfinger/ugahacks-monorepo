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
          fill="white"
          transform="translate(6 9)"
        />
        <path
          d="M78 165 163 145 122 49 232 91 262 9 317 82 434 16 421 111 528 97 474 183 572 236 445 254 477 355 365 308 316 390 260 315 153 371 177 270 54 275 129 218Z"
          fill="#ff5466"
        />
        <image href="/byte.svg" width="292" x="154" y="78" height="248" />
      </g>
      <g transform="translate(40 57) rotate(-13)">
        <rect width="110" height="68" rx="16" fill="#171621" x="4" y="6" />
        <rect width="110" height="68" rx="16" fill="#f9f9fd" />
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
        stroke="white"
        strokeWidth="9"
      />
    </svg>
  );
}
function Tree({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill="#834337" d="M-2 0v-20h4V0z" />
      <path
        fill="#11463a"
        d="M-15-10v-11h3v-6h4v-6h5v-3h7v4h5v5h4v8h3v9h-4v3H-9v-3Z"
      />
      <path
        fill="#319957"
        d="M-14-13v-8h3v-6h4v-5h5v-3h5v4h5v5h4v10H6v4H-4v3h-5v-4Z"
      />
      <path fill="#8ed453" d="M-11-18v-8h5v-5h5v-3h4v5h4v4H2v4h-6v-2h-3v5Z" />
      <path fill="#b9e965" d="M-5-29H0v3h-5zm-5 5h3v3h-3z" />
      <path fill="#175f43" d="M2-19h3v3H2zm5-4h4v3H7zm-16 6h4v3h-4z" />
    </g>
  );
}
function Hall() {
  return (
    <g>
      <path
        fill="#193a46"
        d="M0 0v-29h5v-4h5v-3h6v-3h6v-3h8v-5h2v5h6v3h6v3h6v3h6v4h5V0Z"
      />
      <path fill="#d95339" d="M2-2v-24h57v24z" />
      <path
        fill="#ffc98a"
        d="M2-26h57v3H2zM28-40h4v2h6v3h5v3h6v3H12v-3h5v-3h6v-3h5z"
      />
      {range(7).map((i) => (
        <path
          key={i}
          transform={"translate(" + (4 + i * 8) + " 0)"}
          fill="#1c4151"
          d="M0-20h4v6H0zm0 10h4v8H0z"
        />
      ))}
      {range(4).map((i) => (
        <path
          key={i}
          transform={"translate(" + (16 + i * 9) + " 0)"}
          fill="#fffada"
          d="M0-24h3v23H0zm-1-2h5v4h-5z"
        />
      ))}
      <path fill="#fffada" d="M13-3h36v3H13z" />
      <path fill="#e53a37" d="M31-47v-5h11v5z" />
    </g>
  );
}
function PixelByte() {
  return (
    <g>
      <path
        fill="#163544"
        d="M-12-1v-9h-4v-6h-3v-19h3v-2h6v3h4v4h12v-4h4v-3h6v2h3v19h-3v6h-4v9H5v-3H-5v3Z"
      />
      <path
        fill="#fff9e7"
        d="M-10-3v-9h-4v-6h-3v-16h6v3h4v3H7v-3h4v-3h6v16h-3v6h-4v9H7v-3H-7v3Z"
      />
      <path fill="#536174" d="M-17-33h5v3h4v3h7v8h-3v3h-10v-3h-3Z" />
      <path fill="#ff9a99" d="M-15-31h3v3h2v2h-5Zm30 0h-3v3h-2v2h5Z" />
      <path
        fill="#132739"
        d="M-10-22h3v5h-3Zm17 0h3v5H7Zm-10 4h6v2H1v2h4v2H1v-1h-2v1h-4v-2h4v-2h-2Zm-8 8H11v2h-22Z"
      />
      <path fill="#e72c39" d="M-8-8H8v2H-8z" />
    </g>
  );
}
export function Campus({ wide = false }: { wide?: boolean }) {
  return (
    <svg
      className="campus"
      viewBox={wide ? "0 0 360 124" : "90 0 180 120"}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path fill="#9edfff" d="M0 0H360V124H0Z" />
      {[
        [6, 16],
        [82, 38],
        [120, 12],
        [217, 26],
        [282, 9],
        [325, 38],
      ].map(([x, y], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y})`}
          fill="#fffeef"
          d="M0 11h4V7h7V3h4V0h10v4h4v4h7v3h4v3H0Z"
        />
      ))}
      <path
        fill="#76bbbe"
        d="M0 57h25v6h20v-9h33v8h19v-8h9v-8h7v8h13v12h12v-7h12v-6h13v11h32v-7h13v-7h22v8h27v-7h18v10h50v-9h35v67H0Z"
      />
      <g transform="translate(25 95) scale(1.38)">
        <Hall />
      </g>
      <g transform="translate(259 95) scale(1.23)">
        <Hall />
      </g>
      <g transform="translate(149 92)">
        <Hall />
      </g>
      <path fill="#309550" d="M0 82H360V124H0Z" />
      <path fill="#90d34b" d="M0 94H360V124H0Z" />
      {range(18).map((i) => (
        <Tree
          key={i}
          x={i < 9 ? i * 18 : 360 - (i - 9) * 18}
          y={94 + (i % 3) * 4}
          size={i === 3 || i === 13 ? 0.55 : 1 + (i % 4) * 0.14}
        />
      ))}
      <path fill="#ffe6a4" d="M0 106h360v8H0z" />
      {range(58).map((i) => (
        <path
          key={i}
          transform={`translate(${(i * 49) % 360} ${((i * 17) % 8) + (i % 2 ? 115 : 96)})`}
          fill={i % 3 ? "#479a44" : "#fff8be"}
          d="M0 0h1v1h1v-2h1v3H0z"
        />
      ))}
      <path fill="#206f48" d="M163 106h34v3h-34z" />
      <g transform="translate(180 108)">
        <PixelByte />
      </g>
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
      {theme === "a" ? (
        <Orbit />
      ) : theme === "b" ? (
        <Sticker />
      ) : theme === "d" ? (
        <Campus />
      ) : (
        <Keys />
      )}
    </div>
  );
}
