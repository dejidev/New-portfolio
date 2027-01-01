// The logo: the "webhook" icon from Tabler Icons (TbWebhook, MIT licence), on a green tile.
// The same drawing is in public/logo.svg and the other icons there.
export const TILE = "#1C6545";

// "from" is where each part starts on the loading screen, relative to its place in the logo.
export const parts = [
  { from: { x: 0, y: -20 }, d: "M16 8a4 4 0 1 0 -8 0c0 1.506 .77 2.818 2 3.5l-3 5.5" },
  {
    from: { x: 18, y: 11 },
    d: "M15.066 20.502a4 4 0 1 0 1.934 -7.502c-.706 0 -1.424 .179 -2 .5l-3 -5.5",
  },
  { from: { x: -18, y: 11 }, d: "M4.876 13.61a4 4 0 1 0 6.124 3.39h6" },
];

export const Pieces = () => (
  <g
    transform="translate(32 32) scale(2) translate(-12 -12.5)"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <g className="mark-whole">
      {parts.map(({ d }) => (
        <path key={d} className="mark-piece" pathLength="1" d={d} />
      ))}
    </g>
  </g>
);

const Mark = ({ id, className }) => (
  <svg id={id} viewBox="0 0 64 64" aria-hidden="true" className={`text-white ${className}`}>
    <rect width="64" height="64" rx="16" fill={TILE} />
    <Pieces />
  </svg>
);

export default Mark;
