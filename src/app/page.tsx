import { Hero } from '@/components/sections/Hero';
import { Solutions } from '@/components/sections/Solutions';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}
