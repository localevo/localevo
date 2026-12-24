import './SuccessMap.css';

import { Section } from 'astro-boilerplate-components';
import type { CSSProperties } from 'react';

const stops = [
  {
    icon: 'costuri',
    title: 'Costuri accesibile',
    description:
      'Soluții adaptate bugetului și nevoilor reale ale afacerii tale.',
  },
  {
    icon: 'implementare',
    title: 'Implementare rapidă',
    description: 'Soluții practice, implementate fără întârzieri inutile.',
  },
  {
    icon: 'transparenta',
    title: 'Transparență',
    description: 'Costuri, obiective și etape stabilite clar de la început.',
  },
  {
    icon: 'comunicare',
    title: 'Comunicare directă',
    description: 'Dialog deschis și constant pe parcursul colaborării.',
  },
  {
    icon: 'sprijin',
    title: 'Sprijin continuu',
    description: 'Rămânem alături de tine și după implementarea soluțiilor.',
  },
  {
    icon: 'flexibilitate',
    title: 'Deschidere și flexibilitate',
    description: 'Ascultăm propunerile tale și adaptăm soluțiile împreună.',
  },
] as const;

// Each waypoint includes its arrival time along the 18-second paced SVG motion.
const routes = {
  horizontal: {
    viewBox: '0 0 1000 112',
    start: [12, 56],
    path: [
      'M12 56 C47.665 56 47.665 25 83.33 25',
      'C166.665 25 166.665 87 250 87',
      'C333.335 87 333.335 25 416.67 25',
      'C500 25 500 87 583.33 87',
      'C666.665 87 666.665 25 750 25',
      'C833.335 25 833.335 87 916.67 87',
      'C952.335 87 952.335 56 988 56',
    ].join(' '),
    points: [
      [83.33, 25, 1.346],
      [250, 87, 4.408],
      [416.67, 25, 7.469],
      [583.33, 87, 10.531],
      [750, 25, 13.592],
      [916.67, 87, 16.654],
    ],
  },
  vertical: {
    viewBox: '0 0 68 744',
    start: [34, 12],
    path: [
      'M34 12 C34 37 22 37 22 62',
      'C22 124 46 124 46 186',
      'C46 248 22 248 22 310',
      'C22 372 46 372 46 434',
      'C46 496 22 496 22 558',
      'C22 620 46 620 46 682',
      'C46 707 34 707 34 732',
    ].join(' '),
    points: [
      [22, 62, 1.264],
      [46, 186, 4.358],
      [22, 310, 7.453],
      [46, 434, 10.547],
      [22, 558, 13.642],
      [46, 682, 16.736],
    ],
  },
} as const;

type RouteDirection = keyof typeof routes;

type StopStyle = CSSProperties & {
  '--success-map-column': number;
  '--success-map-horizontal-time': string;
  '--success-map-vertical-time': string;
};

const SuccessRoute = ({ direction }: { direction: RouteDirection }) => {
  const { viewBox, start, path, points } = routes[direction];
  const track = `success-map-${direction}-track`;
  const sphere = `success-map-${direction}-sphere`;
  const duration = '18s';

  return (
    <svg
      className={`success-map-route success-map-route--${direction}`}
      viewBox={viewBox}
      preserveAspectRatio={
        direction === 'horizontal' ? 'xMidYMid meet' : 'none'
      }
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path id={track} d={path} />
        <radialGradient id={sphere} cx="35%" cy="28%" r="74%">
          <stop stopColor="#ffc28e" />
          <stop offset="0.48" stopColor="#ff751f" />
          <stop offset="1" stopColor="#9b4218" />
        </radialGradient>
      </defs>
      <use className="success-map-track-depth" href={`#${track}`} y="3" />
      <use className="success-map-track-surface" href={`#${track}`} />
      <use className="success-map-track-edge" href={`#${track}`} y="-3" />
      {points.map(([x, y, arrival]) => (
        <circle
          className="success-map-marker"
          key={arrival}
          cx={x}
          cy={y}
          r="5"
          style={{ animationDelay: `calc(${arrival}s - 0.81s)` }}
        />
      ))}
      <circle
        className="success-map-sphere-still"
        cx={start[0]}
        cy={start[1]}
        r="8"
        fill={`url(#${sphere})`}
      />
      <g className="success-map-sphere-moving">
        <circle r="8" fill={`url(#${sphere})`}>
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.045;0.955;1"
            dur={duration}
            repeatCount="indefinite"
          />
        </circle>
        <animateMotion calcMode="paced" dur={duration} repeatCount="indefinite">
          <mpath href={`#${track}`} />
        </animateMotion>
      </g>
    </svg>
  );
};

const SuccessMap = () => (
  <Section title={<h2 className="text-white">Harta succesului</h2>}>
    <div className="success-map">
      <SuccessRoute direction="horizontal" />
      <SuccessRoute direction="vertical" />
      <ol
        className="success-map-stops"
        aria-label="Punctele hărții succesului"
        role="list"
      >
        {stops.map(({ icon, title, description }, index) => {
          const style: StopStyle = {
            '--success-map-column': index + 1,
            '--success-map-horizontal-time': `${
              routes.horizontal.points[index]![2]
            }s`,
            '--success-map-vertical-time': `${
              routes.vertical.points[index]![2]
            }s`,
          };

          return (
            <li className="success-map-stop" key={icon} style={style}>
              <img
                className="success-map-icon"
                src={`/assets/images/success-${icon}.webp`}
                srcSet={`/assets/images/success-${icon}-80.webp 80w, /assets/images/success-${icon}.webp 204w`}
                sizes="(min-width: 900px) 64px, 48px"
                alt=""
                width={256}
                height={256}
                loading="lazy"
              />
              <div>
                <h3 className="success-map-title">{title}</h3>
                <p className="success-map-description">{description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </Section>
);

export { SuccessMap };
