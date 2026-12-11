'use client';

import Image from 'next/image';
import { Fragment, useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { SectionTag } from '../components/SectionHeading';
import { brandContent, letterContent } from '../content';

/** Renders text as one span per word, keeping the spaces between them. */
const Words = ({ text }: { text: string }) =>
  text.split(/(\s+)/).map((part, index) =>
    /^\s+$/.test(part) || part === '' ? (
      <Fragment key={index}>{part ? ' ' : null}</Fragment>
    ) : (
      <span className="w" key={index}>
        {part}
      </span>
    )
  );

export const LetterSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // The words light up one by one as you scroll, like you're reading it.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.big .w',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: {
            trigger: '.big',
            start: 'top 80%',
            end: 'center 45%',
            scrub: 0.4,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="letter">
      <div className="wrap grid">
        <div>
          <SectionTag>{letterContent.tag}</SectionTag>
        </div>
        <div>
          <p className="big">
            {letterContent.runs.map((run, index) =>
              'bold' in run && run.bold ? (
                <b key={index}>
                  <Words text={run.text} />
                </b>
              ) : (
                <Words key={index} text={run.text} />
              )
            )}
          </p>
          <p className="sign">
            <Image src={brandContent.mark} alt="" />
            {letterContent.sign}
          </p>
        </div>
      </div>
    </section>
  );
};
