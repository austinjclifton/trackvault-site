import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ShowcaseSection from './components/ShowcaseSection';
import { appContent } from './data/appContent';

function App() {
  useEffect(() => {
    document.title = appContent.seo.title;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.setAttribute('name', 'description');
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute('content', appContent.seo.description);
  }, []);

  return (
    <div className="page-shell">
      <main>
        <HeroSection content={appContent.hero} />
        <ShowcaseSection
          heading={appContent.showcase.heading}
          description={appContent.showcase.description}
          items={appContent.showcase.items}
        />
        <FeaturesSection
          heading={appContent.features.heading}
          description={appContent.features.description}
          items={appContent.features.items}
        />
        <AboutSection
          heading={appContent.about.heading}
          description={appContent.about.description}
          audienceTitle={appContent.about.audienceTitle}
          audienceDescription={appContent.about.audienceDescription}
        />
        <ContactSection
          heading={appContent.contact.heading}
          description={appContent.contact.description}
          labels={appContent.contact.labels}
          reasons={appContent.contact.reasons}
          successMessage={appContent.contact.successMessage}
        />
      </main>
      <Footer
        supportEmail={appContent.footer.supportEmail}
        copyrightName={appContent.footer.copyrightName}
        templateNote={appContent.footer.templateNote}
      />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
