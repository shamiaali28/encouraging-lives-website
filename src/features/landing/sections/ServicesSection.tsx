'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Icon } from '@/components/blocks/icons';
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { servicesContent } from '../content';

const DESKTOP_STEP_MS = 3200;

export const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const count = servicesContent.items.length;

  const show = (index: number) => {
    activeRef.current = index;
    setActive(index);
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      // Phone: the service in the middle of the screen takes the highlight.
      mm.add('(max-width: 900px)', () => {
        ScrollTrigger.create({
          trigger: listRef.current,
          start: 'top 62%',
          end: 'bottom 48%',
          onUpdate: (self) => {
            const index = Math.min(
              count - 1,
              Math.floor(self.progress * count)
            );
            if (index !== activeRef.current) show(index);
          },
        });
      });

      // Desktop: everything fits on screen, so step through on a timer while
      // the section is in view. Hovering the list pauses it.
      mm.add('(min-width: 901px)', () => {
        const list = listRef.current;
        let hovering = false;
        let inView = false;
        const onEnter = () => {
          hovering = true;
        };
        const onLeave = () => {
          hovering = false;
        };
        list?.addEventListener('mouseenter', onEnter);
        list?.addEventListener('mouseleave', onLeave);
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          onToggle: (self) => {
            inView = self.isActive;
          },
        });
        const timer = window.setInterval(() => {
          if (!inView || hovering || document.hidden) return;
          show((activeRef.current + 1) % count);
        }, DESKTOP_STEP_MS);
        return () => {
          window.clearInterval(timer);
          list?.removeEventListener('mouseenter', onEnter);
          list?.removeEventListener('mouseleave', onLeave);
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="offer" id="offer">
      <div className="wrap grid">
        <div className="side reveal">
          <SectionTag>{servicesContent.tag}</SectionTag>
          <SectionTitle
            title={servicesContent.title}
            highlight={servicesContent.highlight}
          />
          <p className="lede">{servicesContent.lede}</p>
          <div className="ophoto" aria-hidden="true">
            {servicesContent.items.map((item, index) => (
              <Image
                key={item.title}
                src={item.image}
                alt=""
                className={cn(index === active && 'on')}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            ))}
            <span className="ocap">{servicesContent.items[active]?.title}</span>
          </div>
        </div>
        <ul ref={listRef} className="svc">
          {servicesContent.items.map((item, index) => (
            <li
              key={item.title}
              className={cn('reveal', index === active && 'active')}
              tabIndex={0}
              onMouseEnter={() => show(index)}
              onFocus={() => show(index)}
            >
              <span className="ic">
                <Icon name={item.icon} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
