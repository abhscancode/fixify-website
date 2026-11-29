import Link from 'next/link';
import { SHOW_PHONE } from '@/lib/site-config'
import { Wrench, Linkedin, Instagram, Mail, Phone, MapPin, Heart, Award, Shield, Clock, Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#solutions", label: "Solutions" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#about", label: "About Us" },
    { href: "#gallery", label: "Gallery" }
  ];

  const services = [
    { href: "#", label: "AC Repair" },
    { href: "#", label: "Refrigerator Service" },
    { href: "#", label: "Washing Machine" },
    { href: "#", label: "Water Heater" }
  ];

  const support = [
    { href: "#testimonials", label: "Testimonials" },
    { href: "/skills", label: "Skill Development" }, // updated label/link
    { href: "#contact", label: "Contact" },
    { href: "#", label: "Emergency Service" }
  ];

  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/fixify-home-services-64698b378/",
      icon: Linkedin,
      label: "LinkedIn",
      color: "hover:text-amber-700"
    },
    {
      href: "https://www.instagram.com/fixify_home_services/",
      icon: Instagram,
      label: "Instagram",
      color: "hover:text-amber-600"
    }
  ];

  const trustBadges = [
    { icon: Award, text: "Certified Technicians" },
    { icon: Shield, text: "Insured Service" },
    { icon: Clock, text: "24/7 Support" }
  ];

  return (
    <footer className="relative overflow-hidden bg-white border-t border-slate-200">
      {/* Match Hero.tsx background */}
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(65%_65%_at_85%_45%,rgba(255,235,150,0.35),transparent_60%),radial-gradient(50%_50%_at_15%_80%,rgba(255,245,200,0.5),transparent_50%)]" />
      <div
        className="pointer-events-none absolute -z-10 inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(0,0,0,0.08) 1px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px, 34px 34px',
        }}
      />
      {/* Subtle amber grid tint */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(245,158,11,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl shadow-md ring-1 ring-amber-300 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500">
                <Wrench className="h-7 w-7 text-black" />
              </div>
              <div>
                <span className="text-2xl font-bold font-headline text-slate-900">
                  Fixify
                </span>
                <p className="text-xs text-amber-700 font-medium">Professional Care</p>
              </div>
            </div>
            <p className="text-slate-700 leading-relaxed mb-6">
              India's most trusted appliance repair service. We bring expert solutions right to your doorstep with guaranteed satisfaction.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              {SHOW_PHONE && (
              <div className="flex items-center gap-3 text-slate-800">
                <Phone className="h-4 w-4 text-amber-600" />
                <a href="tel:+919311322323" className="hover:text-amber-700 transition-colors">
                  9311322323
                </a>
              </div>
              )}
              <div className="flex items-center gap-3 text-slate-800">
                <Mail className="h-4 w-4 text-amber-600" />
                <a href="mailto:fixifyservices007@gmail.com" className="hover:text-amber-700 transition-colors">
                  fixifyservices007@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-800">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span>Pan India Service</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 px-3 py-1 rounded-full ring-1 ring-amber-200 bg-amber-50"
                >
                  <badge.icon className="h-3 w-3 text-amber-600" />
                  <span className="text-xs text-slate-700 font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-slate-700 hover:text-amber-700 transition-colors duration-200 font-medium hover:translate-x-1 transform inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-slate-700 hover:text-amber-700 transition-colors duration-200 font-medium hover:translate-x-1 transform inline-block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Social */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-6 relative">
              Support
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-amber-500 rounded-full" />
            </h3>
            <ul className="space-y-3 mb-8">
              {support.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-slate-700 hover:text-amber-700 transition-colors duration-200 font-medium hover:translate-x-1 transform inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 bg-white hover:bg-amber-50 rounded-xl ring-1 ring-slate-200 hover:ring-amber-200 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
                  >
                    <social.icon className={`h-5 w-5 text-slate-600 ${social.color} transition-colors group-hover:scale-110 transform`} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-2 text-slate-600 text-sm">
              <span>© {currentYear} Fixify Inc. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-6">
              <Link href="#" className="text-slate-600 hover:text-amber-700 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-slate-600 hover:text-amber-700 transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="text-slate-600 hover:text-amber-700 transition-colors text-sm">
                Warranty
              </Link>
            </div>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-slate-600 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
              <span>in India by</span>
              <Link
                href="https://github.com/abhscancode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 ml-1 px-3 py-1.5 rounded-lg transition-all duration-300 group hover:shadow-md relative overflow-hidden ring-1 ring-amber-200 bg-gradient-to-br from-amber-50 via-amber-50 to-amber-100 hover:from-amber-100 hover:to-amber-200 text-slate-800"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="relative">
                  <Github className="h-4 w-4 group-hover:scale-110 transition-all duration-300" />
                </div>
                <span className="font-medium relative z-10">abhscancode</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
