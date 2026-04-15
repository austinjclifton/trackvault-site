import type { FeatureItem } from '../data/appContent';
import FeatureCard from './FeatureCard';
import SectionHeading from './SectionHeading';
import '../styles/features.css';

type FeaturesSectionProps = {
  heading: string;
  description: string;
  items: FeatureItem[];
};

function FeaturesSection({ heading, description, items }: FeaturesSectionProps) {
  return (
    <section className="features section" id="features" aria-labelledby="features-title">
      <SectionHeading title={heading} description={description} centered />
      <div className="features__grid">
        {items.map((feature) => (
          <FeatureCard feature={feature} key={feature.title} />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
