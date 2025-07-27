import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="bg-secondary">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 md:grid-cols-2 md:py-32 lg:gap-20">
        <div className="flex flex-col items-start justify-center text-center md:text-left">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Smarter Appliance Care, Powered by AI
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Fixify combines expert field service with advanced AI to deliver fast, reliable, and predictive appliance repairs. Experience the future of home and business maintenance today.
          </p>
          <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              Schedule a Service
            </Button>
            <Button size="lg" variant="ghost">
              Learn More <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Technician repairing an appliance"
            width={600}
            height={400}
            className="rounded-xl object-cover shadow-2xl"
            data-ai-hint="appliance repair technician"
          />
        </div>
      </div>
    </section>
  );
}
