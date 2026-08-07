import type { FeatureItem } from '../data/appContent';

type FeatureCardProps = {
  feature: FeatureItem;
};

// Moved to module scope — previously declared inside FeatureCard, causing
// a new function object to be created on every render of every card.
function FeatureIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'storage':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="5" width="16" height="5" rx="1.5" />
          <rect x="4" y="11.5" width="16" height="5" rx="1.5" />
          <circle cx="8" cy="8" r="1" fill="white" />
          <circle cx="8" cy="14.5" r="1" fill="white" />
        </svg>
      );
    case 'import':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v10" />
          <path d="m8.5 10.5 3.5 3.5 3.5-3.5" />
          <path d="M5 18h14" />
        </svg>
      );
    case 'edit':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19h4l8.5-8.5-4-4L5 15v4Z" />
          <path d="m12.5 7.5 4 4" />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="4.5" />
          <path d="m14 14 4.5 4.5" />
        </svg>
      );
    case 'playlist':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 7h9" />
          <path d="M6 11h9" />
          <path d="M6 15h6" />
          <path d="M17 6v8.5a2.5 2.5 0 1 1-2-2.45V8.5l5-1.5V13a2.5 2.5 0 1 1-2-2.45" />
        </svg>
      );
    case 'theme':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4a8 8 0 1 0 0 16Z" />
          <path d="M12 4a8 8 0 0 1 0 16" fill="white" />
        </svg>
      );
    default:
      return null;
  }
}

function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="feature-card__accent" aria-hidden="true">
        <FeatureIcon icon={feature.icon} />
      </div>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </article>
  );
}

export default FeatureCard;
