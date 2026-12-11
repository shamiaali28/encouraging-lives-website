// Page title and description used by Google and link previews (WhatsApp, Facebook, etc.)

// The preview lives on GitHub Pages until the site moves to encouraginglives.co.uk.
const PREVIEW_URL = 'https://shamiaali28.github.io/encouraging-lives-website';

export const SITE = {
  name: 'Encouraging Lives CIC',
  title: 'Encouraging Lives CIC | Supported housing in Birmingham',
  description:
    'Furnished, supported homes in Birmingham for adults 18+ who need a stable place to live and help to move forward. Referrals reviewed within 2 hours.',
  shareDescription:
    'Furnished, supported homes in Birmingham for adults 18+. Referrals reviewed within 2 hours.',
  url: process.env.NEXT_PUBLIC_URL || PREVIEW_URL,
  locale: 'en_GB',
  themeColor: '#0b1a2e',
  // While this is a preview, keep it out of Google. Set to true at launch.
  indexable: false,
} as const;
