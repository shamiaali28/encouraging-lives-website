'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { routeContent } from '../content';

// The arc is drawn in a 1200×220 box and stretched to the page width.
const VIEW_W = 1200;
const VIEW_H = 220;
const ARC = 'M150 210 C 330 20, 870 20, 1050 210';

export const RouteSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const sunRef = useRef<HTMLSpanElement>(null);

  // The sun travels along the arc as you scroll (desktop only; hidden on phones).
  useGSAP(
    () => {
      const box = boxRef.current;
      const guide = guideRef.current;
      const fill = fillRef.current;
      const sun = sunRef.current;
      if (!box || !guide || !fill || !sun) return;
      const length = fill.getTotalLength();
      fill.style.strokeDasharray = `${length}`;

      const place = (progress: number) => {
        const point = guide.getPointAtLength(length * progress);
        const rect = box.querySelector('svg')?.getBoundingClientRect();
        if (!rect) return;
        sun.style.transform = `translate(${(point.x / VIEW_W) * rect.width}px,${(point.y / VIEW_H) * rect.height}px)`;
        fill.style.strokeDashoffset = `${length * (1 - progress)}`;
      };
      place(0);

      const mm = gsap.matchMedia();
      mm.add(
        '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
        () => {
          const state = { progress: 0 };
          gsap.to(state, {
            progress: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 0.6,
            },
            onUpdate: () => place(state.progress),
          });
          const onResize = () => place(state.progress);
          window.addEventListener('resize', onResize);
          return () => window.removeEventListener('resize', onResize);
        }
      );
      mm.add('(min-width: 901px) and (prefers-reduced-motion: reduce)', () => {
        place(1);
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="route" id="route">
      <div className="wrap">
        <div className="top">
          <div>
            <SectionTag tone="night">{routeContent.tag}</SectionTag>
            <SectionTitle
              title={routeContent.title}
              highlight={routeContent.highlight}
            />
          </div>
          <p className="lede">{routeContent.lede}</p>
        </div>
        <div ref={boxRef} className="arcbox" aria-hidden="true">
          <svg
            className="arc"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="arcg" x1="0" x2="1">
                <stop offset="0" stopColor="#ffb45c" />
                <stop offset=".55" stopColor="#00CFD9" />
                <stop offset="1" stopColor="#00727a" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="210"
              x2="1200"
              y2="210"
              stroke="#d9e0e6"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={guideRef}
              d={ARC}
              fill="none"
              stroke="#d9e0e6"
              strokeWidth="2"
              strokeDasharray="4 7"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={fillRef}
              d={ARC}
              fill="none"
              stroke="url(#arcg)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span ref={sunRef} className="sun" />
        </div>
        <div className="stops">
          {routeContent.stops.map((stop) => (
            <div className="stop" key={stop.title}>
              <span className="time">{stop.time}</span>
              <h3>{stop.title}</h3>
              <p>{stop.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
