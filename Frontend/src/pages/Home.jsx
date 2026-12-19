import Hero from '../components/Hero.jsx';
import Clients from '../components/Clients.jsx';
import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import Industries from '../components/Industries.jsx';
import Faq from '../components/Faq.jsx';
import Cta from '../components/Cta.jsx';
import { WhoWeAre, IndiaTeaser } from '../components/HomeSections.jsx';
import useMeta from '../hooks/useMeta.js';
import { steps, faqs } from '../data/content.js';

export default function Home() {
  useMeta(null, 'Raiseup Digital Solutions is a Hyderabad-headquartered business services company supporting organisations across media, marketing, strategy, demand generation, talent and India operations.');
  return (
    <>
      <Hero />
      <Clients eyebrow="Our clients" title="Organisations we have worked with" />
      <WhoWeAre />
      <Services />
      <IndiaTeaser />
      <Industries />
      <Process eyebrow="How we work" title="From discovery to reporting, with clear scope" steps={steps} />
      <Faq title="Questions organisations ask us" faqs={faqs} />
      <Cta title="Discuss your requirements with our team" sub="Tell us what you are planning. We will arrange a discovery conversation and outline how we can help." />
    </>
  );
}
