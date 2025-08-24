import { Hero } from '@/components/sections/Hero';
import { Solutions } from '@/components/sections/Solutions';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { About } from '@/components/sections/About';
import DebugResend from '@/components/DebugResend'
export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <HowItWorks />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
      {process.env.NODE_ENV === 'development' && <DebugResend />}
    </>
  );
}
