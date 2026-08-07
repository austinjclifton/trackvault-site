import type { HeroContent } from '../data/appContent';
import '../styles/hero.css';

type HeroSectionProps = {
  content: HeroContent;
};

function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__eyebrow">{content.eyebrow}</p>
        <h1 id="hero-title">{content.tagline}</h1>
        <p className="hero__description">{content.description}</p>
        <div className="hero__actions">
          <a className="button button--primary" href={content.primaryCta.href}>
            {content.primaryCta.label}
          </a>
          {content.secondaryCta ? (
            <a className="button button--secondary" href={content.secondaryCta.href}>
              {content.secondaryCta.label}
            </a>
          ) : null}
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__visual-shell">
          <img src={content.mockup.src} alt={content.mockup.alt} width={1206} height={2622} decoding="async" />
        </div>
        <p className="hero__caption">{content.mockup.caption}</p>
      </div>
    </section>
  );
}

export default HeroSection;
