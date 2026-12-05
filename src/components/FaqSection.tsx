import React, { useState } from 'react';
import './FaqSection.css';

interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    title: 'A. About House of SWAMP',
    items: [
      {
        id: 'faq-1',
        number: '01',
        question: 'What is House of SWAMP (HOS)?',
        answer:
          'House of SWAMP is an independent electronic music platform and movement dedicated to discovering, supporting and showcasing emerging artists and music producers. It aims to create a space where fresh sounds, original productions and independent talent can reach a wider audience.',
      },
      {
        id: 'faq-2',
        number: '02',
        question: 'Who can submit music to HOS?',
        answer:
          'Independent artists, electronic music producers, musicians and emerging talents creating original music can submit their tracks, provided they meet the submission requirements.',
      },
      {
        id: 'faq-3',
        number: '03',
        question: 'Which music genres does HOS accept?',
        answer:
          'HOS will initially focus on HOUSE music within the broader electronic music landscape. Other electronic music genres will be introduced as the platform grows and evolves.',
      },
      {
        id: 'faq-4',
        number: '04',
        question: 'Do I need to be an established or professional artist to participate?',
        answer:
          "Not at all! Whether you're just starting out or an established professional, HOS welcomes everyone. We celebrate artists at every stage of their musical journey, focusing on originality, creativity, production quality and artistic expression rather than popularity or following.",
      },
      {
        id: 'faq-5',
        number: '05',
        question: 'Is there a registration or submission fee?',
        answer:
          'A one-time registration fee of ₹399 is applicable for artists to register with HOS. Once registered, artists can submit additional tracks without having to pay the registration fee again.',
      },
    ],
  },
  {
    title: 'B. Music Submission & Selection',
    items: [
      {
        id: 'faq-6',
        number: '06',
        question: 'How can I submit my music to HOS?',
        answer:
          'Artists can submit their original tracks through the official HOS submission process. A submission form will be shared with registered artists after successful registration.',
      },
      {
        id: 'faq-7',
        number: '07',
        question: 'How many tracks can I submit?',
        answer:
          'Artists may submit 3–4 tracks in a single submission for consideration, subject to the submission guidelines and requirements.',
      },
      {
        id: 'faq-8',
        number: '08',
        question: 'Will every submitted track be selected for release?',
        answer:
          'No. Every submission goes through a selection process. Only tracks that meet the creative direction and quality standards of HOS will be considered for release.',
      },
      {
        id: 'faq-9',
        number: '09',
        question: 'How are tracks selected for HOS?',
        answer:
          'Submissions are evaluated by the HOS selection panel based on originality, creativity, production quality, electronic music sensibilities, musical direction and overall suitability for the platform.',
      },
      {
        id: 'faq-10',
        number: '10',
        question: 'Do I need to submit a music video along with my track?',
        answer:
          'No. Artists are only required to submit their audio tracks. Video content for selected releases will be developed and published through the official HOS YouTube channel.',
      },
      {
        id: 'faq-11',
        number: '11',
        question: 'Can I submit a track that has already been released or distributed elsewhere?',
        answer:
          'HOS primarily considers original music that is suitable for release under its label. Tracks with existing distribution, licensing or exclusivity commitments may require additional verification before consideration.',
      },
      {
        id: 'faq-12',
        number: '12',
        question: 'Can I resubmit my track if it is not selected?',
        answer:
          'Artists may submit a revised or previously unselected track for reconsideration, subject to the submission guidelines and selection process.',
      },
    ],
  },
  {
    title: 'C. Music, Creativity & AI',
    items: [
      {
        id: 'faq-13',
        number: '13',
        question: 'Is incorporating an Indian element into my electronic music track mandatory?',
        answer:
          'No, it is not mandatory. However, HOS encourages artists to explore and incorporate Indian musical influences into their electronic music productions. This could include Indian instruments, traditional sounds, regional influences, vocals, rhythms or cultural textures, while allowing artists to maintain their individual creative expression.',
      },
      {
        id: 'faq-14',
        number: '14',
        question: 'Can I submit music created using AI?',
        answer:
          'AI-assisted music is permitted, provided artists clearly disclose the extent of AI involvement during submission. However, fully AI-generated music will not be accepted.',
      },
      {
        id: 'faq-15',
        number: '15',
        question: 'Do I need to disclose the use of AI-generated elements, samples or sounds?',
        answer:
          'Yes. HOS does not accept fully AI-generated songs. Artists must disclose any use of AI-generated elements or AI-assisted tools in their tracks. Any undisclosed AI involvement or misleading declaration may result in disqualification, track removal or termination of participation, as applicable.',
      },
    ],
  },
  {
    title: '.D. Releases & Artist Recognition',
    items: [
      {
        id: 'faq-16',
        number: '16',
        question: 'How frequently does HOS release music?',
        answer:
          "HOS follows an alternate-episode release structure, with each episode featuring a curated selection of electronic music tracks.Release schedules and updates will be shared with participating artists through HOS's official communication channels and social media.",
      },
      {
        id: 'faq-17',
        number: '17',
        question: 'Will I receive artist credit for my track?',
        answer:
          'Absolutely. Selected artists will receive appropriate artist credits alongside HOS on their respective releases and promotional platforms.',
      },
      {
        id: 'faq-18',
        number: '18',
        question: 'Will my music be released under my name or the HOS label?',
        answer:
          'Selected tracks will be released under the HOS label, with the respective artist receiving appropriate credits. The exact artist and label attribution will be communicated before release.',
      },
    ],
  },
  {
    title: 'E. Revenue Sharing, Payments & Music Rights',
    items: [
      {
        id: 'faq-19',
        number: '19',
        question: 'Will I receive an upfront cash payment for my track or earn through royalties?',
        answer:
          'HOS follows a revenue-sharing model rather than offering a one-time upfront cash payment. Artists earn an agreed share of the revenue generated by their released tracks.',
      },
      {
        id: 'faq-20',
        number: '20',
        question: 'How does the revenue-sharing model work?',
        answer:
          "Revenue generated through streaming, distribution and monetisation is accounted for under the agreed revenue-sharing structure. Applicable distribution fees, commissions and other agreed deductions are accounted for before calculating the artist's share.",
      },
      {
        id: 'faq-21',
        number: '21',
        question: 'What percentage of the revenue will I receive?',
        answer:
          'The applicable revenue-sharing percentage will be communicated to artists before their tracks are signed for release. The exact revenue split, applicable deductions and terms will be outlined in the artist agreement.',
      },
      {
        id: 'faq-22',
        number: '22',
        question: 'When and how will I receive my revenue share?',
        answer:
          'Revenue payments will be processed according to the agreed payment cycle. Artists will receive royalty statements detailing the revenue generated, applicable deductions and their payable share.',
      },
      {
        id: 'faq-23',
        number: '23',
        question: 'Will I retain ownership and rights to my music?',
        answer:
          'Ownership and usage rights will be governed by the artist agreement. Artists should review the agreement to understand the rights granted to HOS, distribution permissions, licensing terms and applicable revenue-sharing arrangements.',
      },
    ],
  },
];

export const FaqSection: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleCategory = (title: string) => {
    setOpenCategory((current) => (current === title ? null : title));
  };

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="hos-faq" aria-labelledby="faq-heading">
      <div className="hos-container">
        <div className="hos-faq__layout">
          <header className="hos-faq__header">
            <span className="hos-faq__eyebrow">FREQUENTLY ASKED</span>
            <h2 id="faq-heading" className="hos-faq__title font-display">
              FAQ
            </h2>
          </header>

          <div className="hos-faq__groups">
            {FAQ_CATEGORIES.map((category, catIdx) => {
              const isCatOpen = openCategory === category.title;
              const catPanelId = `faq-cat-panel-${catIdx}`;
              const catButtonId = `faq-cat-button-${catIdx}`;

              return (
                <div
                  key={category.title}
                  className={`hos-faq__group ${isCatOpen ? 'hos-faq__group--open' : ''}`}
                >
                  <button
                    id={catButtonId}
                    type="button"
                    className="hos-faq__category-trigger"
                    aria-expanded={isCatOpen}
                    aria-controls={catPanelId}
                    onClick={() => toggleCategory(category.title)}
                  >
                    <span className="hos-faq__category font-display">{category.title}</span>
                    <span className="hos-faq__icon" aria-hidden="true">
                      {isCatOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    id={catPanelId}
                    role="region"
                    aria-labelledby={catButtonId}
                    className="hos-faq__list"
                    hidden={!isCatOpen}
                  >
                    {category.items.map((item) => {
                      const isOpen = openId === item.id;
                      const panelId = `faq-panel-${item.id}`;
                      const buttonId = `faq-button-${item.id}`;

                      return (
                        <div
                          key={item.id}
                          className={`hos-faq__item ${isOpen ? 'hos-faq__item--open' : ''}`}
                        >
                          <h4 className="hos-faq__question-wrap">
                            <button
                              id={buttonId}
                              type="button"
                              className="hos-faq__trigger"
                              aria-expanded={isOpen}
                              aria-controls={panelId}
                              onClick={() => toggleItem(item.id)}
                            >
                              <span className="hos-faq__index font-display" aria-hidden="true">
                                {item.number}
                              </span>
                              <span className="hos-faq__question">{item.question}</span>
                              <span className="hos-faq__icon" aria-hidden="true">
                                {isOpen ? '−' : '+'}
                              </span>
                            </button>
                          </h4>

                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            className="hos-faq__panel"
                            hidden={!isOpen}
                          >
                            <p className="hos-faq__answer">{item.answer}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
