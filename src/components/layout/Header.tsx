'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, Wrench, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#about', label: 'About Us' },
  { href: '/assistant', label: 'AI Assistant' },
  { href: '/mission-vision', label: 'Mission & Vision' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 2);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // theme tokens (tweak if you want it lighter/darker)
  const baseNavy = '#132447';   // lighter dark-blue
  const solidNavy = '#0f1e3a';  // a touch deeper for scrolled

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled
          ? 'backdrop-blur-md shadow-lg'
          : 'backdrop-blur-sm'
      }`}
      style={{
        backgroundColor: isScrolled ? `${solidNavy}F2` : `${baseNavy}B3`, // hex + alpha
        borderColor: 'rgba(255,255,255,0.08)',
        boxShadow: isScrolled ? '0 8px 24px rgba(0,0,0,0.25)' : undefined,
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-18 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group z-10">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl blur-sm opacity-25 group-hover:opacity-40 transition-opacity duration-300"
                   style={{ background: 'linear-gradient(135deg,#3b82f6,#2563eb)' }} />
              <div className="relative p-2.5 rounded-xl shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300"
                   style={{ background: 'linear-gradient(135deg,#3b82f6,#2563eb)' }}>
                <Wrench className="h-5 w-5 text-white" />
              </div>
            </div>
            <span className="text-xl lg:text-2xl font-bold font-headline text-white/95 group-hover:text-white transition-colors duration-300">
              Fixify
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-200 rounded-lg transition-all duration-300 hover:text-white hover:bg-white/5 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-300 group-hover:w-3/4 -translate-x-1/2 rounded-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA (Contact only) */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-slate-200 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium"
            >
              <a href="tel:+919311322323" className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </a>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-200 hover:text-white hover:bg-white/5 transition-all duration-300 p-2"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-full sm:w-[380px] border-l"
                style={{
                  backgroundColor: `${solidNavy}F2`,
                  borderColor: 'rgba(255,255,255,0.08)',
                  color: 'white',
                }}
              >
                <div className="flex flex-col h-full">

                  {/* Mobile Header */}
                  <div className="flex items-center justify-between py-4 border-b"
                       style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <Link
                      href="/"
                      className="flex items-center gap-3 group"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="p-2.5 rounded-xl shadow-lg"
                           style={{ background: 'linear-gradient(135deg,#3b82f6,#2563eb)' }}>
                        <Wrench className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-xl font-bold font-headline text-white">Fixify</span>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMenuOpen(false)}
                      className="text-slate-300 hover:text-white hover:bg-white/5 p-2 rounded-lg"
                    >
                      <X className="h-5 w-5" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 py-6">
                    <div className="space-y-2">
                      {navLinks.map((link, index) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center px-4 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 group"
                          onClick={() => setIsMenuOpen(false)}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <span className="flex-1">{link.label}</span>
                          <div className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </Link>
                      ))}
                    </div>
                  </nav>

                  {/* Mobile CTA (Contact only) */}
                  <div className="pt-6 pb-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <Button
                      variant="outline"
                      asChild
                      className="w-full justify-start border-white/15 text-slate-200 hover:text-white hover:bg-white/5 hover:border-white/25 transition-all duration-300 py-3"
                    >
                      <a href="tel:+919311322323" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
                        <Phone className="w-4 h-4 mr-3" />
                        Call Now: +91 9311322323
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
