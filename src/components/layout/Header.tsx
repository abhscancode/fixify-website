'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, Wrench, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#about', label: 'About Us' },
  { href: '/assistant', label: 'AI Assistant' },
 { href: '/amc', label: 'AMC' },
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

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled ? 'backdrop-blur-md shadow-sm' : 'backdrop-blur-sm'
      } border-slate-200`}
      style={{
        // White base with a very light warm tint (subtle)
        background:
          isScrolled
            ? 'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(255,255,255,0.96))'
            : 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,249,219,0.92))',
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group z-10">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-xl blur-sm opacity-25 group-hover:opacity-40 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg,#fde68a,#f59e0b)' }}
              />
              <div
                className="relative p-2.5 rounded-xl shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300"
                style={{ background: 'linear-gradient(135deg,#fde68a,#f59e0b)' }}
              >
                <Wrench className="h-5 w-5 text-white" />
              </div>
            </div>
            <span className="text-xl lg:text-2xl font-bold font-headline text-slate-900 group-hover:text-black transition-colors duration-300">
              Fixify
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-700 rounded-lg transition-all duration-300 hover:text-black hover:bg-amber-50/70 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-300 group-hover:w-3/4 -translate-x-1/2 rounded-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA (Contact) */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-slate-800 hover:text-black hover:bg-amber-50/70 transition-all duration-300 font-medium"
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
                  className="text-slate-800 hover:text-black hover:bg-amber-50/70 transition-all duration-300 p-2"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-full sm:w-[380px] border-l border-slate-200"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,250,230,0.98))',
                  color: 'rgb(15 23 42)', // slate-900
                }}
              >
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between py-4 border-b border-slate-200">
                    <Link
                      href="/"
                      className="flex items-center gap-3 group"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div
                        className="p-2.5 rounded-xl shadow-sm"
                        style={{ background: 'linear-gradient(135deg,#fde68a,#f59e0b)' }}
                      >
                        <Wrench className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-xl font-bold font-headline text-slate-900">Fixify</span>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMenuOpen(false)}
                      className="text-slate-700 hover:text-black hover:bg-amber-50/70 p-2 rounded-lg"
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
                          className="flex items-center px-4 py-3 text-base font-medium text-slate-800 hover:text-black hover:bg-amber-50/70 rounded-xl transition-all duration-300 group"
                          onClick={() => setIsMenuOpen(false)}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <span className="flex-1">{link.label}</span>
                          <div className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </Link>
                      ))}
                    </div>
                  </nav>

                  {/* Mobile CTA (Contact) */}
                  <div className="pt-6 pb-4 border-t border-slate-200">
                    <Button
                      variant="outline"
                      asChild
                      className="w-full justify-start border-slate-300 text-slate-900 hover:text-black hover:bg-amber-50/70 hover:border-slate-400 transition-all duration-300 py-3"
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
