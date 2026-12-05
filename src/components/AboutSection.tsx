import React from 'react';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="hos-about" aria-labelledby="about-heading">
      <div className="hos-container">
        <div className="hos-about__layout">
          <header className="hos-about__header">
            <h2 id="about-heading" className="hos-about__title font-display">
              House of SWAMP
            </h2>
          </header>

          <div className="hos-about__body">
            <p>
              House of SWAMP (HOS) is a space for people who love making, discovering and sharing
              electronic music. Created by The SWAMP Academy, HOS brings independent artists and
              emerging producers together to give new sounds a place to be heard and new artists a
              community to belong to.
            </p>
            <p>
              Whether you&apos;re just starting out or have been making music for years, HOS is
              about sharing what you create, discovering what others are making and being part of a
              community that believes in independent music. Through curated episodes, playlists and
              releases, we want to bring artists closer, introduce listeners to fresh sounds and
              create opportunities for great music to find its audience.
            </p>
            <p>
              Our journey begins with HOUSE music, gradually expanding into other electronic music
              genres. What makes the HOS sound distinctive is its Indian soundscape, bringing
              together electronic music and elements of our cultural identity through instruments,
              vocals, rhythms and sounds. By blending these influences with contemporary electronic
              music, HOS aims to take Indian sounds to the international stage, giving every release
              its own character.
            </p>
            <p>
              At its heart, HOS is about more than just releasing music. It&apos;s about the people
              behind it, the sounds they create and the community that grows when we share them.
            </p>
            <p>Come as an artist. Stay for the music. Be part of the movement.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
