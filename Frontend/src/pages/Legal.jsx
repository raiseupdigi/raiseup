import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageBits.jsx';
import { company, contact } from '../data/content.js';
import useMeta from '../hooks/useMeta.js';

// IMPORTANT: starting drafts only. Have both documents reviewed by a qualified professional before launch.
const UPDATED = '18 December 2026';

export function Privacy() {
  useMeta('Privacy Policy', `How ${company.legalName} collects, uses and protects personal information shared through this website.`);
  return (
    <>
      <PageHero crumb="Privacy policy" eyebrow="Legal" title="Privacy policy" sub={`Last updated ${UPDATED}`} />
      <section className="legal"><div className="wrap prose">
        <p>This policy explains how {company.legalName} ("Raiseup", "we", "us") handles personal information shared with us through this website.</p>
        <h2>Information we collect</h2>
        <p>When you send an enquiry, we receive the details you choose to provide, such as your name, organisation, work email, phone number and message. Our enquiry form prepares an email in your own email application; we receive the information only when you send that email.</p>
        <h2>How we use it</h2>
        <p>We use your information to respond to your enquiry, discuss your requirements and, if we work together, to manage the engagement. We do not sell your personal information.</p>
        <h2>Sharing</h2>
        <p>We share information only where needed to respond to you or deliver agreed services, for example with approved specialist associates working on your assignment, or where required by law.</p>
        <h2>Third-party services</h2>
        <p>This website loads fonts, images and maps from third-party providers (Google Fonts, Unsplash and Google Maps). These providers may receive technical information such as your IP address when the page loads.</p>
        <h2>Retention and security</h2>
        <p>We keep enquiry information only as long as needed for the purposes above and take reasonable steps to protect it. Please do not send confidential information through general enquiries.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete the personal information we hold about you by writing to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
        <h2>Contact</h2>
        <p>{company.legalName}, {contact.address}. Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      </div></section>
    </>
  );
}

export function Terms() {
  useMeta('Website Terms', `Terms of use for the ${company.legalName} website.`);
  return (
    <>
      <PageHero crumb="Website terms" eyebrow="Legal" title="Website terms of use" sub={`Last updated ${UPDATED}`} />
      <section className="legal"><div className="wrap prose">
        <p>These terms apply to your use of this website, operated by {company.legalName}, headquartered in {contact.address}.</p>
        <h2>Information on this website</h2>
        <p>Content on this website is provided for general information about our services. It is not legal, tax, accounting or other professional advice. Raiseup coordinates with qualified professionals where such advice is needed.</p>
        <h2>No guarantees</h2>
        <p>Descriptions of our services do not guarantee any particular result, including media reach, leads, conversions, sales, recruitment outcomes or business expansion. Specific commitments are made only in a signed agreement or statement of work.</p>
        <h2>Engagements</h2>
        <p>Services are provided under a separate written agreement. Raiseup does not sign contracts, approve spend or incur expenses on a client's behalf without written authorisation.</p>
        <h2>Intellectual property</h2>
        <p>The Raiseup name, logo and website content belong to {company.legalName} or its licensors. Photographs are used under the Unsplash licence.</p>
        <h2>Links</h2>
        <p>We are not responsible for the content of external websites linked from this site.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href={`mailto:${contact.email}`}>{contact.email}</a>. See also our <Link to="/privacy-policy">privacy policy</Link>.</p>
      </div></section>
    </>
  );
}
