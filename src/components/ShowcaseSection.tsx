import type { ShowcaseMediaItem } from '../data/appContent';
import SectionHeading from './SectionHeading';
import '../styles/showcase.css';

type ShowcaseSectionProps = {
  heading: string;
  description: string;
  items: ShowcaseMediaItem[];
};

function ShowcaseSection({ heading, description, items }: ShowcaseSectionProps) {
  return (
    <section className="showcase section" id="showcase" aria-labelledby="showcase-title">
      <SectionHeading title={heading} description={description} />
      <div className="showcase__grid">
        {items.map((item) => (
          <article className="showcase-card" key={item.title}>
            <div className="showcase-card__media">
              {item.type === 'video' ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={item.alt}
                  width={1206}
                  height={2622}
                >
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1206}
                  height={2622}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
            <div className="showcase-card__body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ShowcaseSection;
