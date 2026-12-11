import kitchen from '@/assets/kitchen.jpg';
import markLight from '@/assets/mark-light.png';
import mark from '@/assets/mark.png';
import room1 from '@/assets/room1.jpg';
import room3 from '@/assets/room3.jpg';
import room4 from '@/assets/room4.jpg';
import {
  BUSINESS,
  EMAIL_HREF,
  PHONE_HREF,
} from '@/lib/constants/business.constants';
import type { When, Who } from './schemas';
import type {
  Choice,
  ContactItem,
  CtaLink,
  NavLink,
  Partner,
  ResidentPromise,
  ReferralStep,
  RouteStop,
  Service,
  TextRun,
  Value,
} from './types';

// All the words on the home page. Edit text here, not in the components.

export const brandContent = {
  name: BUSINESS.shortName,
  suffix: 'CIC',
  homeLabel: `${BUSINESS.legalName}, back to the top`,
  markLight,
  mark,
};

export const heroContent = {
  nav: [
    { label: 'What we offer', href: '#offer' },
    { label: 'Our homes', href: '#route' },
    { label: 'Referrals', href: '#refer' },
    { label: 'Partners', href: '#partners' },
    { label: "Residents' rights", href: '#charter' },
  ] satisfies NavLink[],
  navLabel: 'Main',
  call: { label: BUSINESS.phone.display, href: PHONE_HREF },
  title: 'Safe homes in Birmingham.',
  dayLine: 'Support by day.',
  nightLine: 'Help through the night.',
  ariaLabel:
    'Safe homes in Birmingham. Support by day, help through the night.',
  sub: 'Furnished, supported homes for adults who need a stable place to live and help to move forward.',
  ctas: [
    { label: 'Make a referral', href: '#refer', variant: 'solid' },
    { label: 'See our homes', href: '#route', variant: 'ghost' },
  ] satisfies CtaLink[],
  photo: room3,
};

export const letterContent = {
  tag: 'For families and carers',
  runs: [
    {
      text: 'If someone you love needs a safe place to live, we can help. We give adults ',
    },
    { text: 'a proper home', bold: true },
    {
      text: ', with their own room, their own key and a support worker who gets to know them. Nobody who lives with us copes on their own.',
    },
  ] satisfies TextRun[],
  sign: 'The Encouraging Lives team, Birmingham',
};

export const valuesContent = {
  label: 'What we stand for',
  values: [
    {
      title: 'Safe.',
      body: 'Secure, furnished homes. Women-only houses too.',
      image: room1,
      alt: 'A furnished bedroom',
    },
    {
      title: 'Supported.',
      body: 'Their own support worker, and a plan agreed with them.',
      image: room4,
      alt: 'A double bedroom',
    },
    {
      title: 'Independent.',
      body: 'Help with money, bills and cooking, ready for a place of their own.',
      image: kitchen,
      alt: 'A shared kitchen',
    },
  ] satisfies Value[],
};

export const servicesContent = {
  tag: 'What we offer',
  title: 'More than',
  highlight: 'just a room.',
  lede: 'Support comes with every room.',
  items: [
    {
      icon: 'home',
      title: 'Furnished homes',
      body: 'Shared houses, en-suite rooms and women-only houses.',
      image: room3,
    },
    {
      icon: 'heart',
      title: 'A plan of their own',
      body: 'Regular sessions with a support worker, plus help with GPs and mental health.',
      image: room4,
    },
    {
      icon: 'card',
      title: 'Everyday skills',
      body: 'Budgeting, bills, cooking and looking after a home.',
      image: kitchen,
    },
    {
      icon: 'key',
      title: 'Moving on',
      body: 'Training, work, and finding a place of their own.',
      image: room1,
    },
  ] satisfies Service[],
};

export const routeContent = {
  tag: 'Living with us',
  title: 'A route,',
  highlight: 'not a timetable.',
  lede: "Nobody is rushed. People move on when they're ready.",
  stops: [
    {
      time: 'The first week',
      title: 'Settling in',
      body: 'Keys, a look around and time to unpack.',
    },
    {
      time: 'The first months',
      title: 'Finding a routine',
      body: 'Benefits sorted, GP booked, sessions started.',
    },
    {
      time: 'As confidence grows',
      title: 'Building skills',
      body: 'Cooking, budgeting, training or volunteering.',
    },
    {
      time: 'When they are ready',
      title: 'Moving on',
      body: 'Help finding a place of their own, and keeping it.',
    },
  ] satisfies RouteStop[],
};

export const referralContent = {
  tag: 'For social workers, housing officers and charities',
  title: 'Making a referral.',
  highlight: 'We reply within 2 hours.',
  lede: "Placements are often urgent. We'll tell you quickly if we have a room.",
  steps: [
    { title: 'Send it', body: 'Use the form or email us.' },
    {
      title: 'We review it',
      body: "We check it's a safe match.",
      chip: 'Within 2 hours',
    },
    { title: 'A viewing', body: 'They see the room first.' },
    { title: 'Move in', body: 'Sign-up and help with benefits.' },
  ] satisfies ReferralStep[],
  houseTitle: 'Who we can house',
  house: [
    'Adults 18+',
    'On Housing Benefit or Universal Credit',
    'Mental health, learning difficulties or neurodiversity',
    '1 to 5 hours of support a week',
  ],
  cta: {
    label: 'Start a referral',
    href: '#call',
    variant: 'solid',
  } satisfies CtaLink,
  email: { label: BUSINESS.email, href: EMAIL_HREF },
};

export const partnersContent = {
  tag: 'Who we work with',
  title: 'Who we',
  highlight: 'work with.',
  lede: 'The people and services around each resident.',
  partners: [
    {
      icon: 'building',
      title: 'Councils and housing teams',
      body: 'Supported housing in Birmingham for adults with low to medium needs.',
    },
    {
      icon: 'people',
      title: 'Social workers and charities',
      body: 'Quick answers on referrals, alongside mental health and community services.',
    },
    {
      icon: 'key',
      title: 'Landlords',
      body: "Own a property in Birmingham? Let's talk.",
    },
  ] satisfies Partner[],
};

export const charterContent = {
  tag: "Residents' rights",
  title: 'What every resident',
  highlight: 'can expect.',
  lede: 'The standards we keep in every house.',
  tellUs: {
    title: 'Unhappy with something?',
    body: 'We want to hear about it.',
    cta: { label: 'Tell us', href: '#call', variant: 'ink' } satisfies CtaLink,
  },
  promises: [
    {
      number: '01',
      title: 'Your own key and your own space.',
      body: 'Staff knock before coming in, except in emergencies or for safety checks.',
    },
    {
      number: '02',
      title: 'A say in your support plan.',
      body: "It's agreed with you, not handed to you.",
    },
    {
      number: '03',
      title: 'A clean, smoke-free home.',
      clock: 'Quiet hours 10pm to 8am',
    },
  ] satisfies ResidentPromise[],
};

export const whoOptions: Choice<Who>[] = [
  { value: 'me', label: 'Me' },
  { value: 'loved-one', label: 'Someone I care about' },
  { value: 'referral', label: 'A referral' },
];

export const whenOptions: Choice<When>[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
];

export const callContent = {
  tag: 'Get in touch',
  title: 'Take the first step.',
  highlight: "We'll call you back.",
  lede: "Leave your number and we'll ring you back, whoever you're asking for.",
  photo: room1,
  contact: [
    { label: 'Call us', value: BUSINESS.phone.display },
    { label: 'Email us', value: BUSINESS.email },
    { label: 'Our office', value: BUSINESS.office.full },
  ] satisfies ContactItem[],
};

export const formContent = {
  title: 'Request a call back',
  sub: 'It only takes a minute.',
  whoLegend: 'Who is it for?',
  nameLabel: 'Your name',
  phoneLabel: 'Phone number',
  whenLegend: 'Best time to call',
  honeypotLabel: 'Leave this empty',
  submit: 'Call me back',
  sending: 'Sending...',
  orCall: 'Or call us now on',
  phone: BUSINESS.phone.display,
  // Shown on the preview, where the form isn't connected to email yet.
  previewBefore:
    "This is a preview, so the form isn't connected yet. Please call",
  sent: "Thanks. We've got your details and will call you back soon.",
  failedBefore: "Sorry, that didn't send. Please call us on",
};

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} ${BUSINESS.legalName}. ${BUSINESS.companyType} ${BUSINESS.companyNumber}`,
  links: [
    { label: 'Feedback & complaints', href: '#charter' },
    { label: BUSINESS.email, href: EMAIL_HREF },
  ] satisfies NavLink[],
};
