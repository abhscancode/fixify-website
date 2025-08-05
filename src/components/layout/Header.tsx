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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-lg shadow-gray-200/20' 
        : 'bg-white/90 backdrop-blur-sm border-b border-gray-100'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-18 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-xl blur-sm opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                <Wrench className="h-5 w-5 text-white" />
              </div>
            </div>
            <span className="text-xl lg:text-2xl font-bold font-headline text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
              Fixify
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-700 rounded-lg transition-all duration-300 hover:text-blue-600 hover:bg-blue-50/80 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 group-hover:w-3/4 transform -translate-x-1/2 rounded-full"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm"
              asChild
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50/80 transition-all duration-300 font-medium"
            >
              <a href="tel:+919311322323" className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </a>
            </Button>
            <Button 
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 font-medium px-6 hover:scale-105"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-700 hover:text-blue-600 hover:bg-blue-50/80 transition-all duration-300 p-2"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              
              <SheetContent 
                side="right" 
                className="w-full sm:w-[380px] bg-white/95 backdrop-blur-xl border-l border-gray-200/60"
              >
                <div className="flex flex-col h-full">
                  
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between py-4 border-b border-gray-100">
                    <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsMenuOpen(false)}>
                      <div className="relative">
                        <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg">
                          <Wrench className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <span className="text-xl font-bold font-headline text-gray-900">
                        Fixify
                      </span>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsMenuOpen(false)}
                      className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-lg"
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
                          className="flex items-center px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50/80 rounded-xl transition-all duration-300 group"
                          onClick={() => setIsMenuOpen(false)}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <span className="flex-1">{link.label}</span>
                          <div className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                      ))}
                    </div>
                  </nav>
                  
                  {/* Mobile CTA Section */}
                  <div className="pt-6 pb-4 border-t border-gray-100 space-y-3">
                    <Button 
                      variant="outline" 
                      asChild
                      className="w-full justify-start text-gray-700 hover:text-blue-600 hover:bg-blue-50/80 hover:border-blue-200 transition-all duration-300 py-3"
                    >
                      <a href="tel:+919311322323" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
                        <Phone className="w-4 h-4 mr-3" />
                        Call Now: +91 9311322323
                      </a>
                    </Button>
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 py-3 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <MessageSquare className="w-4 h-4 mr-3" />
                      Get Quote Now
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