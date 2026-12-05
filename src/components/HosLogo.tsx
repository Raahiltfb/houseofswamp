import React, { useState } from 'react';
import './HosLogo.css';

interface HosLogoProps {
  variant?: 'hero' | 'footer';
}

const LOGO_CANDIDATES = ['/images/hos-logo.png', '/images/hos-logo.svg', '/images/hos-logo.webp'];

/**
 * Renders the official House of Swamp logo image supplied in public/images/.
 * Does NOT redraw or approximate the logo with text if the file is missing.
 */
export const HosLogo: React.FC<HosLogoProps> = ({ variant = 'hero' }) => {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [missing, setMissing] = useState(false);

  const handleError = () => {
    if (candidateIdx < LOGO_CANDIDATES.length - 1) {
      setCandidateIdx((prev) => prev + 1);
    } else {
      setMissing(true);
    }
  };

  if (missing) {
    return (
      <div
        className={`hos-logo-missing hos-logo-missing--${variant}`}
        role="img"
        aria-label="Official House of Swamp logo asset pending"
      >
        <span className="hos-logo-missing__tag">OFFICIAL HOS LOGO ASSET PENDING</span>
        <span className="hos-logo-missing__path">
          Place supplied logo at <code>public/images/hos-logo.png</code> (or <code>.svg</code>)
        </span>
      </div>
    );
  }

  return (
    <img
      src={LOGO_CANDIDATES[candidateIdx]}
      alt="House of Swamp"
      className={`hos-logo hos-logo--${variant}`}
      onError={handleError}
      draggable={false}
    />
  );
};
