'use client';

import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { referralContent } from '../content';

export const ReferralSection = () => {
  const stepsRef = useRef<HTMLOListElement>(null);

  // The line fills as you scroll and each step lights up in turn.
  useGSAP(
    () => {
      const list = stepsRef.current;
      if (!list) return;
      const items = gsap.utils.toArray<HTMLLIElement>('li', list);
      if (prefersReducedMotion()) {
        items.forEach((item) => item.classList.add('on'));
        return;
      }
      gsap.to('.track i', {
        scaleX: 1,
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: 'top 80%',
          end: 'bottom 55%',
          scrub: 0.5,
          onUpdate: (self) => {
            items.forEach((item, index) => {
              const lit =
                self.progress >= index / (items.length - 1) - 0.02 ||
                (index === 0 && self.progress > 0.01);
              item.classList.toggle('on', lit);
            });
          },
        },
      });
      gsap.from(items, {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: list, start: 'top 85%', once: true },
      });
    },
    { scope: stepsRef }
  );

  return (
    <section className="refer" id="refer">
      <div className="box">
        <div className="wrap">
          <div className="rhead reveal">
            <SectionTag style={{ color: 'var(--tq)' }}>
              {referralContent.tag}
            </SectionTag>
            <SectionTitle
              title={referralContent.title}
              highlight={referralContent.highlight}
              breakBefore
            />
            <p className="lede">{referralContent.lede}</p>
          </div>
          <ol ref={stepsRef} className="steps">
            <span className="track" aria-hidden="true">
              <i />
            </span>
            {referralContent.steps.map((step, index) => (
              <li key={step.title}>
                <span className="k">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {step.chip && <span className="chip">{step.chip}</span>}
              </li>
            ))}
          </ol>
          <div className="house reveal">
            <div>
              <h3>{referralContent.houseTitle}</h3>
              <ul className="pills">
                {referralContent.house.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="acts">
              <a
                className={cn('btn', referralContent.cta.variant)}
                href={referralContent.cta.href}
              >
                {referralContent.cta.label}
              </a>
              <a className="mail" href={referralContent.email.href}>
                {referralContent.email.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
