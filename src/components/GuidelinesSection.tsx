import React, { useState } from 'react';
import './GuidelinesSection.css';

interface GuidelinesSectionProps {
  onRegisterClick: () => void;
  onTermsClick: () => void;
}

interface GuidelineItem {
  number: string;
  title: string;
  lines: string[];
}

const GUIDELINES: GuidelineItem[] = [
  {
    number: '01',
    title: 'The Artist Behind the Music',
    lines: [
      "Submit under a consistent and genuine artist name. We want to know who's behind the sound!",
      'Share your existing artist profiles and music-rights registrations, wherever applicable.',
      'Make sure your artist details, credits and information about your music are accurate.',
      "If you're collaborating with other artists, producers or vocalists, make sure everyone involved is properly credited.",
    ],
  },
  {
    number: '02',
    title: "Let's Talk Music",
    lines: [
      'We love original music! Your track should be your own composition or something you have the necessary rights and permissions to release.',
      "Please don't submit tracks that use another artist's released music without proper authorisation, or tracks that are currently involved in copyright disputes, legal claims or ownership conflicts. We want music that's original, cleared and free from legal complications.",
      'Make sure your track is properly produced, mixed and mastered. We want to hear your best work!',
      "Used samples, loops, vocals or third-party elements? Make sure they're properly licensed or cleared. No copyright surprises, please!",
      'All relevant licences and clearance documents for third-party elements used in the track must be submitted along with the final track.',
      'Include complete credits covering producers, composers, vocalists, musicians and other contributors.',
      'Both released and unreleased tracks are welcome, provided all rights and distribution requirements are in place.',
    ],
  },
  {
    number: '03',
    title: 'The Sound of HOS',
    lines: [
      'Each HOS episode will focus on a single EDM genre, with the genre varying from episode to episode depending on the legitimacy and suitability of the tracks submitted.',
      'Artists should mention their primary genre and subgenre (e.g. House – Deep House, Afro House, Tech House, Progressive House).',
      "Got an Indian element in your sound? Bring it in! We love hearing Indian influences woven into electronic music. It's encouraged, not compulsory.",
    ],
  },
  {
    number: '04',
    title: 'AI & Your Music – Keep It Transparent',
    lines: [
      "We're not against experimenting with AI. Music is constantly evolving, and so are the tools and rules we use to create it. However, in line with recent regulations, all AI-assisted elements must be appropriately disclosed and tagged to ensure transparency and compliance with automated tagging requirements.",
      'Used AI anywhere in your track? Tell us! This includes AI-generated vocals, instruments, compositions, production, processing or any other creative element.',
      "Let us know which AI tools you've used and exactly how they've contributed to your track.",
      'Make sure your AI declaration is complete and accurate.',
      'HOS may conduct verification and AI detection checks as part of its screening process.',
      'HOS will frown upon undisclosed AI usage or deliberately hiding AI involvement in your music.Concealment, infringement or misrepresentation may result in disqualification, track removal and termination of your HOS artist profile, subject to the artist agreement and applicable law.',
      "We'd much rather know the whole story behind your music than be surprised later!",
    ],
  },
  {
    number: '05',
    title: 'Artwork – Make It Look the Part',
    lines: [
      'Your artwork is the first impression of your track. Give it some thought!',
      'Artists are responsible for creating and submitting their own artwork.',
      'Artwork must be submitted in 3000 × 3000 px, JPG or PNG format, in RGB colour mode.',
      'Keep it original or make sure you have the necessary rights to use it.',
      'Include the track title, artist name and featured artists (if applicable) along with your artwork.',
      'Let the artwork reflect the mood, sound and personality of your track.',
      'Follow the HOS branding and logo placement guidelines wherever applicable.',
      'Use the prescribed file-naming format when submitting your final artwork to us.',
      'No copyrighted images, unauthorised logos or third-party branding.',
      "If something doesn't quite meet the HOS artwork guidelines, we may ask you to revise it based on the branding, naming and creative guidelines shared by HOS to maintain a consistent visual identity.",
    ],
  },
  {
    number: '06',
    title: 'Submit. Get Heard. Get Selected.',
    lines: [
      'Send us your track along with all the required details and supporting information.',
      'A one-time, non-refundable registration fee of ₹399 applies to join the HOS artist community. Payment does not guarantee track selection or release, as all submissions are independently evaluated by HOS.',
      'Every submission goes through a screening and selection process.',
      'Participation is selection-based. The HOS Selection Committee has the final say on which tracks make it into an episode.',
      "Submitting your music doesn't automatically guarantee a spot. Every track gets considered, but only selected tracks make the lineup.",
      'Artists must follow the announced submission timelines and genre requirements.',
    ],
  },
  {
    number: '07',
    title: 'HOS Episodes & Release Schedule',
    lines: [
      'We want HOS to be a platform that consistently brings fresh music to listeners.',
      'Episode schedules and release frequency will be communicated to artists in advance.',
      'Selected tracks will be featured in HOS episodes and distributed across the official House of SWAMP platforms, including YouTube, Spotify and other digital streaming and social media platforms.',
      'HOS will solely manage the episode programming and release coordination.',
    ],
  },
  {
    number: '08',
    title: "Audio & Video – Here's How It Works",
    lines: [
      'All you need to send us is your audio track. No music video submissions required!',
      'Once your track is selected, HOS takes care of creating the visualiser for video platforms.',
      "Artists must submit 3 photographs in 3 different outfits for use in promotional thumbnails and creatives across HOS's digital platforms.",
      'HOS will independently handle the video content for its releases.',
      "Released tracks will be featured through promotional content across HOS's other digital and social media platforms.",
      'A little about audio quality (Not so little!)',
      'Your track should sound professionally mixed and mastered.',
      'Our proposed integrated loudness target is standardised -14 LUFS.',
      'Audio file format, bit depth, sample rate, stems and final delivery specifications will be shared before submission.',
      'All selected tracks will undergo a final audio quality check and mastering approval process conducted by the QC Team.',
      'We want your music sounding its best, so give that final export a proper check!',
    ],
  },
  {
    number: '09',
    title: 'The Business Side (Credits, Royalties, Etc.)',
    lines: [
      'Because good music deserves the right recognition.',
      'Artist credits will be assigned in accordance with the terms outlined in the contract.',
      'Royalty and revenue-sharing arrangements will be governed by the terms of the contract and communicated before release.',
      'Artists must provide accurate ownership details, collaborator information and rights documentation to ensure royalty allocation in accordance with the contract.',
    ],
  },
  {
    number: '10',
    title: 'A Few Things to Remember (Overview)',
    lines: [
      'Submitting your track means you agree to follow the HOS submission and selection guidelines.',
      'Make sure your music is original or properly cleared for release and distribution.',
      'Be transparent about AI usage, ownership and all third-party contributions.',
      'HOS reserves the right to reject submissions that do not meet its requirements.',
      'Any concerns involving copyright, ownership, misrepresentation or undisclosed AI usage will be handled in accordance with the artist agreement and applicable law.',
      'Final release, distribution and royalty arrangements will be governed by the applicable artist agreement.',
    ],
  },
];

export const GuidelinesSection: React.FC<GuidelinesSectionProps> = ({
  onRegisterClick,
  onTermsClick,
}) => {
  const [introExpanded, setIntroExpanded] = useState(false);
  const [openNumber, setOpenNumber] = useState<string | null>(null);

  const toggleGuideline = (num: string) => {
    setOpenNumber((current) => (current === num ? null : num));
  };

  return (
    <section id="guidelines" className="hos-guidelines" aria-labelledby="guidelines-heading">
      <div className="hos-container">
        <div className="hos-guidelines__layout">
          <header className="hos-guidelines__header">
            <span className="hos-guidelines__eyebrow">HOUSE OF SWAMP (HOS)</span>
            <h2 id="guidelines-heading" className="hos-guidelines__title font-display">
              Artist Guidelines &amp; Submission Policy
            </h2>
            <div className="hos-guidelines__intro">
              <p>Your music. Your sound. Your space.</p>
              {introExpanded && (
                <>
                  <p>
                    Welcome to House of SWAMP! HOS is all about discovering fresh sounds, celebrating
                    electronic music and bringing independent artists together. Rooted in electronic
                    music, we&apos;re building a platform for producers and artists to showcase their
                    creativity, experiment with new sounds and give independent music the space it
                    deserves to be heard.
                  </p>
                  <p>
                    We&apos;re here to discover fresh talent, celebrate individuality and create a
                    community where electronic music continues to evolve.
                  </p>
                  <p>
                    Before you send us your music, here&apos;s everything you need to know about
                    being part of HOS.
                  </p>
                </>
              )}
              <button
                type="button"
                className="hos-guidelines__intro-toggle"
                aria-expanded={introExpanded}
                onClick={() => setIntroExpanded((prev) => !prev)}
              >
                {introExpanded ? 'Minimize −' : 'Read more +'}
              </button>
            </div>
          </header>

          <ol className="hos-guidelines__list">
            {GUIDELINES.map((item) => {
              const isOpen = openNumber === item.number;
              const panelId = `guideline-panel-${item.number}`;
              const buttonId = `guideline-button-${item.number}`;

              return (
                <li
                  key={item.number}
                  className={`hos-guidelines__item ${isOpen ? 'hos-guidelines__item--open' : ''}`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    className="hos-guidelines__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleGuideline(item.number)}
                  >
                    <span className="hos-guidelines__num font-display" aria-hidden="true">
                      {item.number}
                    </span>
                    <span className="hos-guidelines__item-title">{item.title}</span>
                    <span className="hos-guidelines__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="hos-guidelines__item-body"
                    hidden={!isOpen}
                  >
                    <div className="hos-guidelines__item-lines">
                      {item.lines.map((line, idx) => (
                        <p key={idx} className="hos-guidelines__item-text">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="hos-guidelines__closing">
            <p>That&apos;s pretty much it!</p>
            <p>
              Bring us your sound, your ideas and your individuality. We&apos;re here to discover
              music, celebrate artists and build something together.
            </p>
            <p>Welcome to House of SWAMP</p>
          </div>

          <div className="hos-guidelines__actions">
            <button
              type="button"
              className="hos-cta-button font-display"
              onClick={onRegisterClick}
            >
              REGISTER NOW
            </button>

            <a
              href="/terms-and-conditions"
              className="hos-terms-link"
              title="Read Terms & Conditions"
              onClick={(e) => {
                e.preventDefault();
                onTermsClick();
              }}
            >
              Read Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
