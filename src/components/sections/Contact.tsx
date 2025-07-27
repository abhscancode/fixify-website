import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function Contact() {
  return (
    <section id="contact" className="bg-secondary py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a question or need to schedule a service? Our team is ready to help. Fill out the form, and we'll get back to you shortly.
            </p>
            <div className="mt-8 space-y-4 text-muted-foreground">
              <p><strong>Support:</strong> <a href="mailto:support@fixify.com" className="text-primary hover:underline">support@fixify.com</a></p>
              <p><strong>Sales:</strong> <a href="mailto:sales@fixify.com" className="text-primary hover:underline">sales@fixify.com</a></p>
              <p><strong>Address:</strong> 123 Tech Park, Bangalore, India</p>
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
