import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Phone, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="bg-secondary py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            We are Available
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide services across India. Get in touch with us for appliance care services.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Map of India showing service locations"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint="India map"
            />
            <div className="mt-8 space-y-4 text-muted-foreground">
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">Call Us Now!</p>
                  <a href="tel:9311051081" className="text-primary hover:underline">9311051081</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href="mailto:fixifyservices007@gmail.com" className="text-primary hover:underline">fixifyservices007@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="How can we help you?" rows={5} />
            </div>
            <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
