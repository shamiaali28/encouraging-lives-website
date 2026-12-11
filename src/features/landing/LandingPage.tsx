import { RevealOnScroll } from './components/RevealOnScroll';
import { CallbackSection } from './sections/CallbackSection';
import { CharterSection } from './sections/CharterSection';
import { HeroSection } from './sections/HeroSection';
import { LetterSection } from './sections/LetterSection';
import { PartnersSection } from './sections/PartnersSection';
import { ReferralSection } from './sections/ReferralSection';
import { RouteSection } from './sections/RouteSection';
import { ServicesSection } from './sections/ServicesSection';
import { ValuesSection } from './sections/ValuesSection';

export const LandingPage = () => (
  <>
    <HeroSection />
    <main>
      <LetterSection />
      <ValuesSection />
      <ServicesSection />
      <RouteSection />
      <ReferralSection />
      <PartnersSection />
      <CharterSection />
      <CallbackSection />
    </main>
    <RevealOnScroll />
  </>
);
