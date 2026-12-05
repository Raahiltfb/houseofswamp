import React, { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GuidelinesSection } from './components/GuidelinesSection';
import { RegistrationSection } from './components/RegistrationSection';
import { FaqSection } from './components/FaqSection';
import { TermsSection } from './components/TermsSection';
import { Footer } from './components/Footer';

const TERMS_PATH = '/terms-and-conditions';

export const App: React.FC = () => {
  const [route, setRoute] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const syncRoute = () => {
      setRoute({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigateTo = (path: string, scrollTargetId?: string) => {
    if (window.location.pathname + window.location.hash !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute({ pathname: path, hash: '' });

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToRegistration = () => {
    const target = document.getElementById('registration');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isTermsPage =
    route.pathname === TERMS_PATH || route.hash === '#terms-and-conditions';

  return (
    <div className="hos-canvas">
      <main>
        {isTermsPage ? (
          <TermsSection onBackClick={() => navigateTo('/')} />
        ) : (
          <>
            <HeroSection />
            <hr className="hos-rule" />
            <AboutSection />
            <hr className="hos-rule" />
            <GuidelinesSection
              onRegisterClick={scrollToRegistration}
              onTermsClick={() => navigateTo(TERMS_PATH)}
            />
            <hr className="hos-rule" />
            <RegistrationSection />
            <hr className="hos-rule" />
            <FaqSection />
          </>
        )}
      </main>
      <Footer
        onLogoClick={() => navigateTo('/')}
        onGuidelinesClick={isTermsPage ? () => navigateTo('/', 'guidelines') : undefined}
        onTermsClick={() => navigateTo(TERMS_PATH)}
      />
    </div>
  );
};

export default App;
