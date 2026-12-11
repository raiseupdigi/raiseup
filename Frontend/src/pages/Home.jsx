import Hero from '../components/Hero.jsx';
import Stats from '../components/Stats.jsx';
import Clients from '../components/Clients.jsx';
import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import WorkPreview from '../components/Work.jsx';
import Industries from '../components/Industries.jsx';
import Faq from '../components/Faq.jsx';
import Cta from '../components/Cta.jsx';
import useTitle from '../hooks/useTitle.js';
import { stats, steps, faqs } from '../data/content.js';

export default function Home() {
  useTitle('Media, Growth and Talent');
  return (
    <>
      <Hero />
      <Stats items={stats} />
      <Clients />
      <Services />
      <Process eyebrow="How we work" title="A simple model, run with discipline" steps={steps} />
      <WorkPreview />
      <Industries />
      <Faq title="Questions brands ask us" faqs={faqs} />
      <Cta title="Ready to raise your brand?" sub="Tell us where you want to grow. We will show you how to get there." label="Start the conversation" avatars={['1438761681033-6461ffad8d80', '1472099645785-5658abf4ff4e', '1544005313-94ddf0286df2']} />
    </>
  );
}
