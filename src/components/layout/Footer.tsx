import Link from 'next/link';
import { Wrench, Twitter, Facebook, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-2">
            <Wrench className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold font-headline">Fixify</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link href="#solutions" className="hover:text-primary">
              Solutions
            </Link>
            <Link href="#how-it-works" className="hover:text-primary">
              How It Works
            </Link>
            <Link href="#about" className="hover:text-primary">
              About Us
            </Link>
            <Link href="#gallery" className="hover:text-primary">
              Gallery
            </Link>
            <Link href="#testimonials" className="hover:text-primary">
              Testimonials
            </Link>
            <Link href="/assistant" className="hover:text-primary">
              AI Assistant
            </Link>
            <Link href="#contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" />
            </Link>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Fixify Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
