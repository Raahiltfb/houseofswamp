import React, { useState } from 'react';
import './TermsSection.css';

interface TermsSectionProps {
  onBackClick: () => void;
}

interface TermsClause {
  title: string;
  paragraphs: string[];
}

const TERMS_CLAUSES: TermsClause[] = [
  {
    title: '1. About House of SWAMP',
    paragraphs: [
      'House of SWAMP is an independent electronic music discovery and release platform established by The SWAMP Academy. HOS aims to bring independent artists, music producers and electronic music enthusiasts together through curated music releases, playlists and community-driven initiatives.',
      'HOS follows an alternate-episode release structure, featuring curated selections of electronic music across different episodes. HOUSE music will lead the initial releases, with other electronic music genres introduced as the platform expands.',
      'HOS also embraces a distinctive Indian soundscape, encouraging the integration of Indian musical elements into electronic music.',
    ],
  },
  {
    title: '2. Use of the Website',
    paragraphs: [
      '2.1. Users agree to access and use the HOS website only for lawful purposes and in accordance with these Terms.',
      '2.2. Users must not use the website in any manner that may disrupt its functionality, compromise its security or interfere with the experience of other users.',
      '2.3. Users must not attempt to gain unauthorised access to the website, its servers, systems, databases or associated services.',
      '2.4. Users must not upload, share or transmit any material that is unlawful, misleading, defamatory, abusive, fraudulent or infringes upon the rights of any third party.',
      '2.5. HOS reserves the right to restrict or suspend access to the website where a user is found to be in violation of these Terms or applicable laws.',
    ],
  },
  {
    title: '3. Artist Eligibility and Participation',
    paragraphs: [
      '3.1. HOS welcomes emerging and established independent music artists and producers.',
      '3.2. Artists must provide accurate and complete information when registering, submitting music or participating in HOS activities.',
      '3.3. Artists below the age of 18 must obtain consent from a parent or legal guardian before participating. Additional documentation may be required.',
      '3.4. Participation in HOS is subject to these Terms, the applicable submission guidelines and any additional agreements required for selected artists.',
    ],
  },
  {
    title: '4. Music Submission Requirements',
    paragraphs: [
      '4.1. All submitted tracks must be original compositions created by the submitting artist or works for which the artist has obtained all necessary rights, permissions and authorisations.',
      '4.2. Submitted tracks must meet the technical and creative requirements communicated by HOS.',
      '4.3. Artists must not submit tracks containing unauthorised samples, copyrighted recordings, third-party compositions, vocals or other material for which the necessary permissions have not been obtained.',
      '4.4. Artists are solely responsible for obtaining all necessary licences, clearances, permissions and consents for any third-party material incorporated into their submissions.',
      '4.5. All collaborators, co-producers, vocalists, songwriters, performers and other contributors must be accurately disclosed during submission, along with their respective contributions and any agreed ownership or revenue shares.',
      '4.6. HOS reserves the right to request additional information, supporting documents, licences, permissions, contributor confirmations or revisions before considering a track for release.',
      '4.7. Tracks involved in any ongoing or unresolved legal dispute or issue are not eligible for submission or release through HOS. This includes, without limitation, any pending or threatened claim, complaint, legal notice, takedown request, injunction, investigation, court proceeding or other dispute relating to copyright, ownership, authorship, samples, licensing, permissions, contractual rights or any other legal issue concerning the track or any part of it. The track may only be considered once the matter has been fully and conclusively resolved and HOS has received satisfactory written evidence of such resolution. HOS may reject or suspend any submission where a legal issue is identified or reasonably suspected.',
      '4.8. By submitting a track, the artist represents and warrants that, to the best of their knowledge after making reasonable enquiries, the track is not subject to any ongoing or unresolved legal dispute, claim, restriction or proceeding and that all information and documentation provided to HOS is complete and accurate. The artist must promptly notify HOS if any such issue arises after submission or approval and before or after release.',
    ],
  },
  {
    title: '5. AI-Generated and AI-Assisted Music',
    paragraphs: [
      '5.1. AI-assisted music and AI-generated elements are permitted, provided artists clearly disclose the extent of AI involvement during submission.',
      '5.2. Fully AI-generated songs will not be accepted by HOS.',
      '5.3. Artists must disclose the use of AI-generated vocals, instrumental elements, melodies, compositions, samples or other AI-assisted contributions incorporated into their tracks.',
      '5.4. Artists remain responsible for ensuring that their use of AI tools and generated material does not infringe upon third-party intellectual property or other applicable rights.',
      '5.5.Failure to disclose AI involvement or providing false, incomplete or misleading information may result in rejection, disqualification, track removal or termination of participation, as applicable. HOS reserves the right to pursue appropriate legal action and seek remedies against the artist for any such misrepresentation, non-disclosure or breach, in accordance with applicable laws and regulations.',
    ],
  },
  {
    title: '6. Selection and Approval',
    paragraphs: [
      '6.1. All submissions are subject to review and selection by the HOS selection team.',
      '6.2. Selection may be based on originality, creativity, production quality, artistic expression, genre suitability and alignment with the creative direction of HOS.',
      '6.3. Submission of a track does not guarantee selection, acceptance or release.',
      '6.4. HOS reserves the right to accept or reject any submission at its discretion.',
      '6.5. HOS may request modifications or additional information before granting final approval.',
      '6.6. Selection of a track does not constitute confirmation of release until all applicable documentation and agreements have been completed.',
    ],
  },
  {
    title: '7. Intellectual Property Rights',
    paragraphs: [
      '7.1. All content available on the HOS website, including its name, logo, branding, graphics, text, visual identity and other original materials, is owned by or lawfully licensed to HOS or The SWAMP Academy, unless otherwise stated.',
      '7.2. No website content may be copied, reproduced, distributed, modified, commercially exploited or used without prior written permission from the relevant rights holder.',
      "7.3. Ownership of Artists' Music: Unless expressly agreed otherwise in a separate written agreement, artists retain ownership of the musical compositions, lyrics, sound recordings (masters), performances and other original creative material submitted to HOS. Submission, selection or participation in HOS does not, by itself, constitute an assignment, sale or transfer of copyright or ownership to HOS or The SWAMP Academy.",
      '7.4. Permission to Review Submissions: By submitting a track, the artist grants HOS a limited, non-exclusive, royalty-free permission to access, listen to, reproduce and internally share the submitted material solely for reviewing, evaluating, selecting and administering the submission. This permission does not authorise HOS to commercially release, distribute, license, sell or otherwise commercially exploit the track.',
      '7.5. Rights for Approved Releases: If a track is selected for release, the artist may be required to grant HOS, The SWAMP Academy and/or their appointed distributors, aggregators, platforms and service providers the rights necessary to distribute, make available, communicate to the public, promote, market and otherwise exploit the approved release through the agreed channels and territories. The specific rights granted, including their scope, duration, territory, exclusivity (if any), permitted uses and conditions, must be set out in a separate written agreement entered into before the track is commercially released. No rights beyond those expressly granted in that agreement shall be deemed to have been transferred or licensed.',
      "7.6. Artist's Rights and Clearances: The artist is responsible for ensuring that they own or control, or have obtained all necessary rights, licences, permissions and consents for the track and all material incorporated into it. This includes, where applicable, compositions, lyrics, sound recordings, samples, loops, beats, vocals, performances, artwork and contributions from co-writers, producers, musicians and other collaborators.",
      '7.7. Credits and Contributor Permissions: Artists must accurately identify all contributors and rights holders and obtain their required consents and permissions for the proposed submission and release. Artists must ensure that all ownership, credit and revenue-share information supplied to HOS is accurate and has been agreed by the relevant contributors.',
      '7.8. Disputed or Infringing Material: Artists must not submit or authorise the release of material that infringes, misappropriates or violates any third-party copyright, neighbouring right, trademark, publicity, privacy or other legal right. HOS may request supporting documentation, licences, permissions, split sheets or contributor confirmations at any stage.',
      '7.9. HOS may reject, suspend, withhold or remove a submission or release if ownership or permissions are disputed, unclear, incomplete or reasonably suspected to violate applicable law or these Terms. HOS may also withhold a release or the revenue reasonably connected to it while a rights dispute is being investigated or resolved.',
      '7.10. Artists are responsible for promptly informing HOS of any claim, dispute, notice, restriction or legal proceeding relating to a submitted or released track. The artist remains responsible for resolving disputes concerning ownership, authorship, samples, contributions, permissions, credits or rights relating to their material.',
    ],
  },
  {
    title: '8. Artist Credits and Collaborator Information',
    paragraphs: [
      '8.1. Artists must provide accurate ownership, authorship, composition, production and collaborator details during submission.',
      '8.2. All relevant contributors must be disclosed, and their respective contributions must be mutually agreed upon.',
      '8.3. Artist credits will be assigned in accordance with the terms outlined in the applicable agreement.',
      '8.4. HOS shall not be responsible for disputes arising from incorrect, incomplete or misleading information provided by artists.',
    ],
  },
  {
    title: '9. Royalties and Revenue Sharing',
    paragraphs: [
      '9.1. Separate Written Agreement: Any royalty, revenue-share or other payment arrangement applicable to a selected track will be governed by a separate written agreement between HOS and the relevant artist(s) and/or rights holders. The applicable commercial terms must be communicated and agreed in writing before the track is commercially released. Submission, selection or approval of a track does not, by itself, create an entitlement to any fixed payment, royalty, revenue percentage or minimum income.',
      '9.2. Revenue-Share Terms: The separate written agreement will specify the applicable revenue-share percentage or formula, the revenue streams covered, the basis on which the share is calculated, any permitted deductions, reporting frequency, payment timelines, payment method, applicable currency, minimum payout threshold (if any), and any other relevant commercial conditions. No percentage, deduction, expense recovery or payment obligation will be implied unless it is set out in the applicable written agreement or required by law.',
      "9.3. Basis of Calculation: Unless the applicable written agreement expressly provides otherwise, the artist's share will be calculated only on revenue actually received by HOS, The SWAMP Academy or the relevant appointed distribution or payment partner in connection with the applicable release, after the deductions expressly permitted under that agreement. Such deductions may include platform, distributor, aggregator, collection, payment-processing, withholding, tax, currency-conversion or other agreed charges. The agreement must identify which deductions apply and how they are calculated.",
      '9.4. Different Revenue Rights: Revenue from streaming, downloads, video platforms, social media platforms, licensing and other forms of exploitation may be treated differently under the applicable agreement. Publishing income, composition royalties, performance royalties, neighbouring rights income and other amounts collected separately by publishers, collecting societies, rights organisations or third parties are distinct from a revenue share on the sound recording and will not automatically be included in the HOS revenue share unless expressly stated in writing.',
      '9.5. Contributor and Split Information: Artists must provide accurate and complete ownership details, collaborator information, credits and agreed revenue allocations. Where a track involves multiple artists, producers, composers, songwriters, performers or other contributors, HOS may require signed split sheets, contributor declarations, licences, consents or other supporting documents before release or payment. Artists are responsible for ensuring that all relevant contributors have agreed to the information and allocations submitted to HOS.',
      '9.6. Statements and Payments: Revenue statements and payment schedules, including the frequency of accounting, payment timelines, minimum payout threshold (if any), payment currency and applicable transfer or bank charges, will be governed by the applicable written agreement. Artists must provide accurate bank, tax and other payment information reasonably required to process payments. Payments may be deferred where required information is missing or inaccurate, where a genuine rights or allocation dispute exists, or where payment is restricted by applicable law or a third-party provider.',
      '9.7. Third-Party Reporting and Adjustments: Revenue reported by digital platforms, distributors or other third parties may be delayed, revised, withheld, reversed or adjusted due to their reporting cycles, policies, refunds, chargebacks, invalid activity, fraud, taxes, currency conversion or other applicable processes. Any adjustment, recovery or set-off relating to amounts previously reported or paid will be handled in accordance with the applicable written agreement and applicable law.',
      '9.8. Disputes and Withholding: If HOS receives a credible claim or becomes aware of a dispute concerning ownership, authorship, permissions, credits or revenue allocation for a track, HOS may suspend release or distribution and withhold the revenue reasonably connected to the affected track or disputed share until the matter is resolved or adequate documentation is provided. HOS may rely on the written ownership and allocation information supplied by the artist(s), subject to any contrary evidence or legal requirement.',
      "9.9. No Guarantee of Earnings: HOS does not guarantee any minimum number of streams, downloads, views, placements, audience reach, commercial opportunities or revenue from any release. Actual earnings depend on exploitation of the release, platform reporting and payment, distribution arrangements, audience engagement and other factors beyond HOS's reasonable control.",
      '9.10. No Automatic Transfer of Copyright: An artist\'s entitlement to a revenue share under a separate written agreement does not, by itself, determine or transfer ownership of the underlying composition, lyrics, sound recording or other intellectual property. Any assignment, transfer or licence of such rights must be expressly documented in the applicable written agreement.',
      '9.11. Order of Precedence: In the event of any conflict between this section and a separately executed Artist Release and Distribution Agreement, the signed agreement will prevail in relation to the specific release and commercial arrangements it covers. Any amendment to the agreed revenue-share or payment terms must be made in writing and accepted by the relevant parties.',
    ],
  },
  {
    title: '10. Release Structure and Distribution',
    paragraphs: [
      '10.1. HOS follows an alternate-episode release structure, with different episodes featuring curated selections of electronic music tracks.',
      '10.2. HOUSE music will lead the initial releases, with other electronic music genres introduced as the platform expands.',
      '10.3. HOS retains the right to curate, sequence and schedule tracks across its episodes.',
      '10.4. Release schedules and updates will be communicated to participating artists through official HOS communication channels and social media.',
      '10.5. HOS may work with third-party distributors and digital music platforms for the distribution and release of selected tracks, subject to applicable agreements.',
      '10.6. HOS does not guarantee specific release dates, streaming numbers, playlist placements, audience reach or commercial performance.',
    ],
  },
  {
    title: '11. Artwork and Branding',
    paragraphs: [
      '11.1. Artists must comply with the artwork, naming, branding and creative guidelines communicated by HOS.',
      '11.2. HOS may provide relevant visual identity guidelines and specifications to maintain consistency across its releases and promotional material.',
      '11.3. Artists must ensure that all submitted artwork and visual material is original or appropriately licensed.',
      '11.4. HOS reserves the right to request modifications to artwork that does not comply with its guidelines.',
      '11.5. The HOS name, logo, trademarks and visual identity may not be used without prior written authorisation, except where expressly permitted.',
    ],
  },
  {
    title: '12. Marketing and Promotional Rights',
    paragraphs: [
      '12.1. HOS may promote selected artists and releases through its website, social media platforms, playlists, promotional campaigns and other communication channels.',
      '12.2. Artists may be requested to provide biographies, photographs, artist profiles and other relevant promotional information.',
      '12.3. The use of artist names, photographs, biographies and track-related material for promotional purposes will be subject to applicable permissions and agreements.',
      '12.4. Artists are encouraged to share official HOS releases and announcements through their own communication channels.',
    ],
  },
  {
    title: '13. Withdrawal, Removal and Disqualification',
    paragraphs: [
      '13.1. Artists wishing to withdraw a submitted track before selection must notify HOS through its official communication channels.',
      '13.2. Withdrawal requests after selection or approval for release will be subject to the applicable agreement.',
      '13.3. HOS reserves the right to reject, suspend or remove any submission or release that violates these Terms, infringes third-party rights, is subject to an ongoing or unresolved legal dispute or contains false or misleading information.',
      "13.4. HOS may disqualify or terminate an artist's participation in cases involving plagiarism, copyright infringement, undisclosed AI involvement, fraudulent declarations, failure to disclose a legal claim or dispute, or other material violations.",
      '13.5. If a legal claim, dispute, notice, takedown request, investigation or proceeding arises in relation to a submitted or released track, the artist must promptly notify HOS and provide relevant details and documentation. HOS may suspend consideration, withhold approval, pause distribution, request evidence of resolution or take down or request removal of the affected track, subject to the applicable agreement, platform procedures and applicable law.',
      '13.6. Removal of an already distributed track will be subject to the applicable agreement and the procedures of the relevant distribution platforms.',
    ],
  },
  {
    title: '14. Third-Party Websites and Services',
    paragraphs: [
      '14.1. The HOS website may contain links to third-party websites, digital music platforms, distribution services or other external resources.',
      '14.2. Such links are provided for convenience and informational purposes only.',
      '14.3. HOS does not own or control these third-party platforms and shall not be responsible for their content, policies, availability, security or practices.',
      '14.4. Users accessing third-party websites or services are subject to the respective terms, conditions and privacy policies of those platforms.',
    ],
  },
  {
    title: '15. Disclaimers and Limitation of Liability',
    paragraphs: [
      '15.1. The HOS website and its content are provided on an "as available" basis. HOS does not guarantee uninterrupted access, error-free functionality or continuous availability.',
      '15.2. HOS shall not be responsible for technical failures, service interruptions, distribution delays or platform-related restrictions beyond its reasonable control.',
      '15.3. HOS does not guarantee commercial success, streaming performance, audience engagement or any particular professional outcome for participating artists.',
      '15.4. HOS and The SWAMP Academy shall not be responsible for disputes between artists, collaborators, co-producers or other rights holders concerning ownership, authorship, credits or revenue allocation, except where liability arises under applicable law or an agreement.',
      '15.5. Nothing in these Terms shall exclude or restrict any liability that cannot legally be excluded or restricted under applicable law.',
    ],
  },
  {
    title: '16. Indemnification',
    paragraphs: [
      'Users and participating artists agree to indemnify and hold harmless HOS, The SWAMP Academy and their authorised representatives, employees and affiliates against third-party claims, losses, damages, liabilities and reasonable legal expenses arising from:',
      'Violation of these Terms or applicable agreements.',
      'Infringement of third-party intellectual property or other legal rights.',
      'False, misleading or inaccurate declarations.',
      'Failure to obtain necessary permissions, licences or clearances.',
      'Unauthorised use of website content, branding or proprietary material.',
      'This provision shall apply to the extent permitted by applicable law.',
    ],
  },
  {
    title: '17. Privacy and Personal Information',
    paragraphs: [
      '17.1. HOS may collect personal information submitted through its website, registration forms, music submissions and other communication channels.',
      '17.2. Such information may be used for submission reviews, artist communication, participation management, release coordination and other legitimate operational purposes.',
      '17.3. Personal information will be handled in accordance with the HOS Privacy Policy and applicable data protection laws.',
      '17.4. Users are encouraged to review the Privacy Policy available on the HOS website to understand how their information is collected, used and protected.',
    ],
  },
  {
    title: '18. Amendments to These Terms',
    paragraphs: [
      '18.1. HOS reserves the right to revise or update these Terms from time to time.',
      '18.2. Updated Terms will be published on the official HOS website along with the revised effective or updated date.',
      '18.3. Continued use of the website following the publication of revised Terms will be subject to applicable law and any consent requirements.',
      '18.4. Changes affecting existing artist release arrangements will remain subject to the applicable agreements.',
    ],
  },
  {
    title: '19. Governing Law and Jurisdiction',
    paragraphs: [
      '19.1. These Terms shall be governed by and interpreted in accordance with the laws of India.',
      '19.2. Subject to applicable law, the courts of Mumbai, Maharashtra, India shall have jurisdiction over disputes arising from or relating to these Terms.',
    ],
  },
  {
    title: '20. General Provisions',
    paragraphs: [
      '20.1. These Terms, together with the applicable policies, submission guidelines and separately executed agreements, constitute the framework governing the use of the HOS website and participation in its activities.',
      '20.2. In the event of any inconsistency between these Terms and a separately executed agreement relating to a selected track, the provisions of the specific agreement shall prevail in relation to the subject matter covered by it.',
      '20.3. If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue to remain in effect to the extent permitted by law.',
      '20.4. Failure to enforce any provision of these Terms shall not constitute a waiver of the right to enforce that provision subsequently.',
    ],
  },
  {
    title: '21. Contact Us',
    paragraphs: [
      'For questions, concerns or clarifications regarding these Terms, users may contact:',
      'House of SWAMP (HOS)An initiative by The SWAMP AcademyWebsite: https://www.theswampacademy.comEmail: [Insert Official HOS Email Address]',
    ],
  },
];

export const TermsSection: React.FC<TermsSectionProps> = ({ onBackClick }) => {
  const [openClause, setOpenClause] = useState<string | null>(null);

  const toggleClause = (title: string) => {
    setOpenClause((current) => (current === title ? null : title));
  };

  return (
    <section
      id="terms-and-conditions"
      className="hos-terms"
      aria-labelledby="terms-heading"
    >
      <div className="hos-container">
        <div className="hos-terms__layout">
          <header className="hos-terms__header">
            <a
              href="/"
              className="hos-terms__back"
              onClick={(e) => {
                e.preventDefault();
                onBackClick();
              }}
            >
              ← Back to House of SWAMP
            </a>
            <span className="hos-terms__eyebrow">LEGAL</span>
            <h1 id="terms-heading" className="hos-terms__title font-display">
              Terms &amp; Conditions
            </h1>
          </header>

          <div className="hos-terms__list">
            {TERMS_CLAUSES.map((clause, idx) => {
              const isOpen = openClause === clause.title;
              const panelId = `terms-panel-${idx}`;
              const buttonId = `terms-button-${idx}`;

              return (
                <article
                  key={clause.title}
                  className={`hos-terms__clause ${isOpen ? 'hos-terms__clause--open' : ''}`}
                >
                  <h2 className="hos-terms__clause-heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="hos-terms__clause-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleClause(clause.title)}
                    >
                      <span className="hos-terms__clause-title font-display">{clause.title}</span>
                      <span className="hos-terms__icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h2>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="hos-terms__clause-body"
                    hidden={!isOpen}
                  >
                    {clause.paragraphs.map((text, pIdx) => (
                      <p key={pIdx} className="hos-terms__paragraph">
                        {text}
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
