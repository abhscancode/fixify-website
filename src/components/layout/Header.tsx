'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X, Wrench } from 'lucide-react';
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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm supports-[backdrop-filter]:bg-white/90 shadow-sm">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-lg bg-blue-600 shadow-md group-hover:shadow-lg group-hover:bg-blue-700 transition-all duration-300">
            <Wrench className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold font-headline text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
            Fixify
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition-all duration-300 hover:text-blue-600 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="ghost" 
            className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
          >
            Contact
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
          >
            Get Quote
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-gray-200">
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <Link href="/" className="flex items-center gap-3 group">
                    <div className="p-2 rounded-lg bg-blue-600 shadow-md">
                      <Wrench className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold font-headline text-gray-900">
                      Fixify
                    </span>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="mt-8 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors duration-300 p-2 rounded-lg hover:bg-blue-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col gap-3">
                    <Button 
                      variant="ghost" 
                      className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 justify-start"
                    >
                      Contact
                    </Button>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white shadow-md justify-start"
                    >
                      Get Quote
                    </Button>
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}