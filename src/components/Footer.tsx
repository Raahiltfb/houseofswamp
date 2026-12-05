import React from 'react';
import { HosLogo } from './HosLogo';
import './Footer.css';

interface FooterProps {
  onLogoClick: () => void;
  onGuidelinesClick?: () => void;
  onTermsClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onLogoClick,
  onGuidelinesClick,
  onTermsClick,
}) => {
  return (
    <footer className="hos-footer">
      <div className="hos-container hos-footer__inner">
        <div className="hos-footer__brand">
          <a
            href="/"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              onLogoClick();
            }}
          >
            <HosLogo variant="footer" />
          </a>
        </div>

        <nav className="hos-footer__nav" aria-label="Footer navigation">
          <a
            href="/#guidelines"
            className="hos-footer__link"
            onClick={(e) => {
              if (onGuidelinesClick) {
                e.preventDefault();
                onGuidelinesClick();
              }
            }}
          >
            Guidelines
          </a>
          <a
            href="/terms-and-conditions"
            className="hos-footer__link"
            title="Read Terms & Conditions"
            onClick={(e) => {
              e.preventDefault();
              onTermsClick();
            }}
          >
            Terms &amp; Conditions
          </a>
        </nav>

        <p className="hos-footer__copy">
          &copy; 2026 House of Swamp. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
