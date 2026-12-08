import { nameLettering } from "@/components/name-lettering";

const outline = nameLettering.letters.join(" ");
const nodes = [[15, 20], [78, 20], [15, 99], [78, 99], [142, 35], [212, 13], [275, 19], [395, 99]];

export function HeroName() {
  return (
    <h1 className="hero-title" id="hero-title">
      <span className="sr-only">Ezekiel</span>
      <svg
        className="hero-lettering"
        viewBox={`0 0 ${nameLettering.width} 115`}
        width={nameLettering.width}
        height="115"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="hero-lettering-fill">
            <rect className="lettering-sweep" width={nameLettering.width} height="115" />
          </clipPath>
          <linearGradient id="hero-lettering-ink" x1="0%" y1="35%" x2="100%" y2="65%">
            <stop offset="0%" stopColor="var(--ink)" />
            <stop offset="46%" stopColor="var(--ink)" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <path className="lettering-outline" d={outline} vectorEffect="non-scaling-stroke" />
        <path className="lettering-trace" d={outline} pathLength="1" vectorEffect="non-scaling-stroke" />
        <g clipPath="url(#hero-lettering-fill)">
          <path d={outline} fill="url(#hero-lettering-ink)" />
        </g>
        <g className="lettering-guides">
          <path className="lettering-baselines" d="M4 35H408M4 99H408" vectorEffect="non-scaling-stroke" />
          <path className="lettering-handles" d="M15 20L78 20M15 99L78 99M212 13L244 2 275 19" vectorEffect="non-scaling-stroke" />
          {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />)}
        </g>
        <path className="lettering-underline" d="M15 108H96" pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </h1>
  );
}
