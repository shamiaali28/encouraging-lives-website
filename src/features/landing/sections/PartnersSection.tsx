import { Icon } from '@/components/blocks/icons';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { partnersContent } from '../content';

export const PartnersSection = () => (
  <section className="partners" id="partners">
    <div className="wrap">
      <div className="phead reveal">
        <div>
          <SectionTag>{partnersContent.tag}</SectionTag>
          <SectionTitle
            title={partnersContent.title}
            highlight={partnersContent.highlight}
          />
        </div>
        <p className="lede">{partnersContent.lede}</p>
      </div>
      <div className="pgrid">
        {partnersContent.partners.map((partner) => (
          <div className="pcard reveal" key={partner.title}>
            <span className="ic">
              <Icon name={partner.icon} />
            </span>
            <h3>{partner.title}</h3>
            <p>{partner.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
