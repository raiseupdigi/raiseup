import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import Cta from '../components/Cta.jsx';
import { PageHero } from '../components/PageBits.jsx';
import { steps } from '../data/content.js';
import useMeta from '../hooks/useMeta.js';

export default function ServicesIndex() {
  useMeta('Our Services', 'Seven service pillars: media planning and buying, digital marketing, business strategy, B2B demand generation, brand consulting, executive and technology recruitment, and India market entry and business support.');
  return (
    <>
      <PageHero crumb="Our Services" eyebrow="Our services" title="Seven capabilities, one integrated partner." sub="Media, marketing, strategy, demand generation, brand, recruitment and India market support, delivered under one scope and one reporting rhythm." />
      <Services eyebrow="Service pillars" title="Choose a service to learn more" sub="Each service page explains what is included, how we work and the questions organisations usually ask." />
      <Process eyebrow="How we work" title="From discovery to reporting, with clear scope" steps={steps} />
      <Cta title="Discuss your requirements" sub="Tell us what you are planning and we will suggest the right combination of services." />
    </>
  );
}
