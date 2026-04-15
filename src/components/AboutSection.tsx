import SectionHeading from './SectionHeading';
import '../styles/about.css';

type AboutSectionProps = {
  heading: string;
  description: string;
  audienceTitle: string;
  audienceDescription: string;
};

function AboutSection({
  heading,
  description,
  audienceTitle,
  audienceDescription,
}: AboutSectionProps) {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="about__panel">
        <SectionHeading title={heading} description={description} />
        <div className="about__detail">
          <h3>{audienceTitle}</h3>
          <p>{audienceDescription}</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
