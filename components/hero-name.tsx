import { nameLettering } from "@/components/name-lettering";

const drafting = {
  ezekiel: {
    curve: "M15 20C38 3 67 5 78 20M15 99C48 107 61 90 78 99M212 13L244 2 275 19",
    nodes: [[15, 20], [78, 20], [15, 99], [78, 99], [142, 35], [212, 13], [275, 19], [395, 99]],
    accent: "M6 100L64 13H91L33 105Z",
  },
  godwin: {
    curve: "M13 72C3 39 31 14 64 18M64 18L92 11M164 99C163 65 198 43 230 35M338 99C355 108 405 96 435 99",
    nodes: [[13, 72], [64, 18], [94, 99], [164, 99], [230, 35], [337, 99], [435, 99]],
    accent: "M0 96L55 12H90L34 101Z",
  },
};

export function HeroName() {
  return (
    <h1 className="hero-title" id="hero-title">
      <span className="sr-only">Ezekiel Godwin</span>
      {nameLettering.map(({ id, width, letters }) => {
        const outline = letters.join(" ");
        const { curve, nodes, accent } = drafting[id];
        const fillId = `hero-lettering-${id}-fill`;
        const clipId = `hero-lettering-${id}-shape`;

        return (
          <svg
            key={id}
            className={`hero-lettering hero-lettering-${id}`}
            viewBox={`0 0 ${width} 115`}
            width={width}
            height="115"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <clipPath id={fillId}>
                <rect className="lettering-sweep" width={width} height="115" />
              </clipPath>
              <clipPath id={clipId}><path d={outline} /></clipPath>
            </defs>
            <path className="lettering-outline" d={outline} vectorEffect="non-scaling-stroke" />
            <path className="lettering-trace" d={outline} pathLength="1" vectorEffect="non-scaling-stroke" />
            <g clipPath={`url(#${fillId})`}>
              <path className="lettering-ink" d={outline} />
              <path className="lettering-accent" d={accent} clipPath={`url(#${clipId})`} />
            </g>
            <g className="lettering-guides">
              <path className="lettering-baselines" d={`M4 35H${width - 4}M4 99H${width - 4}`} vectorEffect="non-scaling-stroke" />
              <path className="lettering-handles" d={curve} vectorEffect="non-scaling-stroke" />
              {nodes.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 1.75} y={y - 1.75} width="3.5" height="3.5" />)}
            </g>
          </svg>
        );
      })}
    </h1>
  );
}
