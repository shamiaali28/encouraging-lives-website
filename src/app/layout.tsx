import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Montagu_Slab } from 'next/font/google';
import Script from 'next/script';
import ogPhoto from '@/assets/room3.jpg';
import { BUSINESS } from '@/lib/constants/business.constants';
import { SITE } from '@/lib/constants/site.constants';
import './globals.css';

// Validate environment variables on server startup
if (typeof window === 'undefined') {
  import('@/lib/env');
}

// Variable font with the optical-size axis, like the approved mockup: big
// headings get the wide display cut, small text the sturdier one.
const montagu = Montagu_Slab({
  variable: '--font-montagu',
  subsets: ['latin'],
  axes: ['opsz'],
});

const hanken = Hanken_Grotesk({
  variable: '--font-hanken',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  robots: SITE.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: 'website',
    url: SITE.url,
    title: SITE.title,
    description: SITE.shareDescription,
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      { url: ogPhoto.src, width: ogPhoto.width, height: ogPhoto.height },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.shareDescription,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: SITE.themeColor,
};

// Runs before the page paints. Adds "js" so animated parts can start hidden;
// visitors who prefer reduced motion never get it, so they see everything as is.
const motionFlag = `(function(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')})();`;

const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BUSINESS.legalName,
  alternateName: BUSINESS.shortName,
  url: SITE.url,
  email: BUSINESS.email,
  telephone: BUSINESS.phone.tel,
  description: SITE.description,
  areaServed: { '@type': 'City', name: 'Birmingham' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.office.street,
    addressLocality: BUSINESS.office.locality,
    addressRegion: BUSINESS.office.region,
    postalCode: BUSINESS.office.postcode,
    addressCountry: BUSINESS.office.country,
  },
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Companies House company number',
    value: BUSINESS.companyNumber,
  },
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  // suppressHydrationWarning: the motion script adds a class to <html>.
  <html
    lang="en-GB"
    className={`${montagu.variable} ${hanken.variable}`}
    suppressHydrationWarning
  >
    <body>
      <Script id="motion-flag" strategy="beforeInteractive">
        {motionFlag}
      </Script>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
      />
      {children}
    </body>
  </html>
);

export default RootLayout;
