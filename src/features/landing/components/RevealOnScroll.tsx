'use client';

import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Fades and lifts every `.reveal` element a little, once, as it scrolls into
 * view. Adds `shown` so CSS can draw the card and list lines.
 * (Not `in`: `.call .in` is a layout class.)
 */
export const RevealOnScroll = () => {
  useGSAP(() => {
    const targets = gsap.utils.toArray<HTMLElement>('.reveal');
    if (prefersReducedMotion()) {
      targets.forEach((el) => el.classList.add('shown'));
      return;
    }
    ScrollTrigger.batch(targets, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        const els = batch as HTMLElement[];
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          overwrite: true,
          onStart: () => els.forEach((el) => el.classList.add('shown')),
        });
      },
    });
  });
  return null;
};
