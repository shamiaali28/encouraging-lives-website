'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { valuesContent } from '../content';

export const ValuesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // The photos drift slightly as you scroll past.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('.pic img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.15, yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="values"
      aria-label={valuesContent.label}
    >
      <div className="wrap grid">
        {valuesContent.values.map((value) => (
          <div className="v" key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.body}</p>
            <div className="pic">
              <Image
                src={value.image}
                alt={value.alt}
                sizes="(max-width: 900px) 100vw, 33vw"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
