import type { StaticImageData } from 'next/image';
import type { IconName } from '@/components/blocks/icons';

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
  variant: 'solid' | 'ghost' | 'ink' | 'line';
}

/** A run of text in the letter. `bold` runs are highlighted. */
export interface TextRun {
  text: string;
  bold?: boolean;
}

export interface Value {
  title: string;
  body: string;
  image: StaticImageData;
  alt: string;
}

export interface Service {
  icon: IconName;
  title: string;
  body: string;
  image: StaticImageData;
}

export interface RouteStop {
  time: string;
  title: string;
  body: string;
}

export interface ReferralStep {
  title: string;
  body: string;
  chip?: string;
}

export interface Partner {
  icon: IconName;
  title: string;
  body: string;
}

export interface ResidentPromise {
  number: string;
  title: string;
  body?: string;
  clock?: string;
}

export interface ContactItem {
  label: string;
  value: string;
}

export interface Choice<T extends string> {
  value: T;
  label: string;
}
