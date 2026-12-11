import { MoonIcon } from '@/components/blocks/icons';
import { cn } from '@/lib/utils';
import { SectionTag, SectionTitle } from '../components/SectionHeading';
import { charterContent } from '../content';

export const CharterSection = () => (
  <section className="charter" id="charter">
    <div className="wrap grid">
      <div className="reveal">
        <SectionTag tone="night">{charterContent.tag}</SectionTag>
        <SectionTitle
          title={charterContent.title}
          highlight={charterContent.highlight}
        />
        <p className="lede">{charterContent.lede}</p>
        <div className="tellus">
          <div>
            <b>{charterContent.tellUs.title}</b>
            <span>{charterContent.tellUs.body}</span>
          </div>
          <a
            className={cn('btn', charterContent.tellUs.cta.variant)}
            href={charterContent.tellUs.cta.href}
          >
            {charterContent.tellUs.cta.label}
          </a>
        </div>
      </div>
      <ol>
        {charterContent.promises.map((promise) => (
          <li className="reveal" key={promise.number}>
            <i className="r">{promise.number}</i>
            <div>
              <b>{promise.title}</b>
              {promise.body && <span>{promise.body}</span>}
              {promise.clock && (
                <span className="clock">
                  <MoonIcon />
                  {promise.clock}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
