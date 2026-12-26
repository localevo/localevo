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

// Two cubic Hermite segments per quarter wave keep the extrema on the
// center of each grid cell. Both ends meet the midline at the same slope.
function wave(length: number, center: number, amplitude: number, vertical = false) {
  const segments = stops.length * 4;
  const step = length / segments;
  const angle = Math.PI / 4;
  const point = (x: number, y: number) =>
    (vertical ? [y, x] : [x, y]).map((v) => +v.toFixed(4)).join(' ');
  const value = (i: number) => center - amplitude * Math.sin(i * angle);
  const tangent = (i: number) => -amplitude * Math.cos(i * angle) * angle / 3;

  let path = `M${point(0, center)}`;
  for (let i = 0; i < segments; i += 1) {
    const start = point((i + 1 / 3) * step, value(i) + tangent(i));
    const end = point((i + 2 / 3) * step, value(i + 1) - tangent(i + 1));
    path += `C${start} ${end} ${point((i + 1) * step, value(i + 1))}`;
  }
  return path;
}

const routes = {
  horizontal: { viewBox: '0 0 1000 112', path: wave(1000, 56, 31) },
  vertical: { viewBox: '0 0 68 744', path: wave(744, 34, 12, true) },
} as const;

type RouteDirection = keyof typeof routes;

type StopStyle = CSSProperties & {
  '--success-map-column': number;
  '--success-map-arrival': string;
};

const SuccessRoute = ({ direction }: { direction: RouteDirection }) => {
  const { viewBox, path } = routes[direction];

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
      <path className="success-map-track" d={path} />
      <path className="success-map-progress" d={path} pathLength={1} />
    </svg>
  );
};

const SuccessMap = () => (
  <Section title={<h2 className="text-white">Harta succesului</h2>}>
    <div className="success-map">
      <input
        type="checkbox"
        className="success-map-pause"
        aria-label="Pauză pentru animația traseului"
        title="Oprește sau reia animația traseului"
      />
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
            '--success-map-arrival': `${(18 * (index + 0.5)) / stops.length}s`,
          };

          return (
            <li className="success-map-stop" key={icon} style={style}>
              <img
                className="success-map-icon"
                src={`/assets/icons/success-${icon}.svg`}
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
