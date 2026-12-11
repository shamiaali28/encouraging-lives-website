import Image from 'next/image';
import { CallbackForm } from '../components/CallbackForm';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { callContent, footerContent } from '../content';

export const CallbackSection = () => (
  <section className="call" id="call">
    <div className="box">
      <div className="bg" aria-hidden="true">
        <Image src={callContent.photo} alt="" sizes="100vw" />
      </div>
      <div className="wrap">
        <div className="in">
          <div>
            <SectionTag tone="night" style={{ color: 'var(--amber)' }}>
              {callContent.tag}
            </SectionTag>
            <SectionTitle
              title={callContent.title}
              highlight={callContent.highlight}
            />
            <p className="lede">{callContent.lede}</p>
          </div>
          <CallbackForm />
        </div>
        <div className="contact">
          {callContent.contact.map((item) => (
            <div key={item.label}>
              <small>{item.label}</small>
              <b>{item.value}</b>
            </div>
          ))}
        </div>
        <footer className="foot">
          <span>{footerContent.copyright}</span>
          <nav>
            {footerContent.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  </section>
);
