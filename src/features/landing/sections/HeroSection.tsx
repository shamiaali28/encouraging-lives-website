'use client';

import Image from 'next/image';
import { Fragment, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import { Lockup } from '../components/Lockup';
import { heroContent } from '../content';

// The room photo is 4:3. The scene is sized like object-fit: cover so the
// lamp glows (positioned in % of the photo) stay on the lamps at any size.
const PHOTO_RATIO = 4 / 3;
const GLOWS = [
  { kind: 'lamp', left: '40.5%', top: '43.5%' },
  { kind: 'lamp', left: '63%', top: '43%' },
  { kind: 'pend', left: '62.5%', top: '5%' },
  { kind: 'floor', left: '52%', top: '62%' },
] as const;

const FIRST_NIGHT_MS = 1800;
const CYCLE_MS = 5000;

/** Splits the headline into words of single letters for the blur-in. */
const Letters = ({ text }: { text: string }) =>
  text.split(' ').map((word, wordIndex) => (
    <Fragment key={`${word}-${wordIndex}`}>
      {wordIndex > 0 && ' '}
      <span className="word" aria-hidden="true">
        {word.split('').map((char, charIndex) => (
          <span className="ch" key={charIndex}>
            {char}
          </span>
        ))}
      </span>
    </Fragment>
  ));

export const HeroSection = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [night, setNight] = useState(false);

  // Keep the photo layer covering the frame.
  useEffect(() => {
    const frame = frameRef.current;
    const scene = sceneRef.current;
    if (!frame || !scene) return;
    const fit = () => {
      const w = frame.clientWidth;
      const h = frame.clientHeight;
      let sw = w;
      let sh = w / PHOTO_RATIO;
      if (sh < h) {
        sh = h;
        sw = h * PHOTO_RATIO;
      }
      scene.style.width = `${sw}px`;
      scene.style.height = `${sh}px`;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // Day and night swap on their own while the hero is on screen.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;
    let visible = true;
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    observer.observe(frame);
    let interval: number | undefined;
    const first = window.setTimeout(() => {
      setNight(true);
      interval = window.setInterval(() => {
        if (visible && !document.hidden) setNight((isNight) => !isNight);
      }, CYCLE_MS);
    }, FIRST_NIGHT_MS);
    return () => {
      observer.disconnect();
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, []);

  // Intro: letters blur in, then the rest of the headline and the buttons.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.l1 .ch',
        { opacity: 0, filter: 'blur(12px)', y: 8 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.014,
          delay: 0.1,
        }
      );
      gsap.fromTo(
        '.swap, .head p, .switch',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.5,
          stagger: 0.12,
        }
      );
      // Keep the scene centred (CSS translate -50%) while it zooms in.
      gsap.fromTo(
        sceneRef.current,
        { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1.08 },
        {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 1,
          duration: 2.4,
          ease: 'power2.out',
        }
      );
    },
    { scope: frameRef }
  );

  return (
    <header className="hero">
      <div
        ref={frameRef}
        className={cn('frame', night ? 'is-night' : 'is-day')}
      >
        <div ref={sceneRef} className="scene" aria-hidden="true">
          <Image
            className="day"
            src={heroContent.photo}
            alt=""
            priority
            sizes="100vw"
          />
          <Image
            className="night"
            src={heroContent.photo}
            alt=""
            priority
            sizes="100vw"
          />
          <div className="tint" />
          {GLOWS.map((glow, index) => (
            <span
              key={index}
              className={cn('glow', glow.kind)}
              style={{ left: glow.left, top: glow.top }}
            />
          ))}
        </div>

        <nav className="nav" aria-label={heroContent.navLabel}>
          <Lockup />
          <div className="links">
            {heroContent.nav.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="cta" href={heroContent.call.href}>
            {heroContent.call.label}
          </a>
        </nav>

        <div className="head">
          <h1 aria-label={heroContent.ariaLabel}>
            <span className="l1">
              <Letters text={heroContent.title} />
            </span>{' '}
            <span className="swap" aria-hidden="true">
              <span className="sd">{heroContent.dayLine}</span>
              <span className="sn">{heroContent.nightLine}</span>
            </span>
          </h1>
          <p>{heroContent.sub}</p>
        </div>

        <div className="switch">
          <div className="hero-ctas">
            {heroContent.ctas.map((cta) => (
              <a
                key={cta.href}
                className={cn('btn', cta.variant)}
                href={cta.href}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
