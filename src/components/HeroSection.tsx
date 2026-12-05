import React from 'react';
import { HosLogo } from './HosLogo';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="hos-hero" aria-label="House of Swamp Introduction">
      <div className="hos-container hos-hero__content">
        <div className="hos-hero__logo-wrap">
          <HosLogo variant="hero" />
        </div>
      </div>
    </section>
  );
};
