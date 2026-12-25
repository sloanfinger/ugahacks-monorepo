const skin = ["#c67a53", "#f8bd8b", "#985135", "#ffdbac", "#e79e71"];
const hair = [
  "#322737",
  "#593734",
  "#191a2a",
  "#994936",
  "#452e31",
  "#dca552",
  "#2e2438",
];
const colors = [
  "#b9deff",
  "#f8b6ac",
  "#bbebcf",
  "#e3c8ff",
  "#ffd391",
  "#a8dbda",
  "#fac8dd",
];
const styles = [
  "M3 10V5H5V3H7V2H14V4H16V5H17V10H15V7H12V6H10V7H7V8H5V10Z",
  "M2 15V7H3V4H5V3H7V2H13V3H15V5H17V7H18V15H15V8H13V6H12V5H11V7H8V8H5V15Z",
  "M2 9V6H3V4H5V2H8V1H12V2H15V3H17V5H18V9H15V7H13V8H11V7H9V8H6V7H5V9Z",
  "M3 9V4H5V3H9V2H11V1H15V3H17V6H16V8H15V6H12V7H5V9Z",
  "M3 12V5H5V3H7V2H13V3H15V5H17V12H15V8H14V7H13V8H8V6H7V8H5V12Z",
  "M3 9V6H4V4H7V3H8V1H12V3H14V4H16V6H17V9H15V7H13V6H7V7H5V9Z",
];
export function Portrait({ seed }: { seed: number }) {
  const face = skin[seed % skin.length];
  const ink = hair[(seed * 3) % hair.length];
  return (
    <svg
      className="portrait"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path fill={colors[seed % colors.length]} d="M0 0H20V20H0Z" />
      <path
        fill={face}
        d="M5 6H15V10H16V12H15V14H13V15H12V18H8V15H7V14H5V12H4V10H5Z"
      />
      <path fill={ink} d={styles[seed % styles.length]} />
      <path fill="#211c30" d="M7 9H8V11H7ZM12 9H13V11H12ZM9 13H11V14H9Z" />
      {seed % 4 === 0 && (
        <path
          fill="none"
          stroke="#2b1c28"
          strokeWidth=".6"
          d="M5.5 8.5h4v3h-4zM10.5 8.5h4v3h-4zM9.5 9.5H11"
        />
      )}
      <path
        fill={
          ["#263969", "#a1193e", "#327364", "#7649a9", "#2c293b"][
            (seed * 7 + Math.floor(seed / 3)) % 5
          ]
        }
        d="M2 20V18H4V17H7V16H8V17H12V16H13V17H16V18H18V20Z"
      />
      <path fill="white" d="M7 16H8V17H12V16H13V18H7Z" />
    </svg>
  );
}
