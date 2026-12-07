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
          <clipPath id="hero-lettering-shape"><path d={outline} /></clipPath>
        </defs>
        <path className="lettering-outline" d={outline} vectorEffect="non-scaling-stroke" />
        <path className="lettering-trace" d={outline} pathLength="1" vectorEffect="non-scaling-stroke" />
        <g clipPath="url(#hero-lettering-fill)">
          <path className="lettering-ink" d={outline} />
          <path className="lettering-accent" d="M6 100L64 13H91L33 105ZM270 102L327 14H359L303 102Z" clipPath="url(#hero-lettering-shape)" />
        </g>
        <g className="lettering-guides">
          <path className="lettering-baselines" d="M4 35H408M4 99H408" vectorEffect="non-scaling-stroke" />
          <path className="lettering-handles" d="M15 20C38 3 67 5 78 20M15 99C48 107 61 90 78 99M212 13L244 2 275 19" vectorEffect="non-scaling-stroke" />
          {nodes.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 1.75} y={y - 1.75} width="3.5" height="3.5" />)}
        </g>
        <path className="lettering-underline" d="M17 108C48 104 108 105 165 106" pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </h1>
  );
}
