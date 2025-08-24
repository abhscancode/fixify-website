import Link from 'next/link';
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
    { href: "/assistant", label: "AI Assistant" },
    { href: "#contact", label: "Contact" },
    { href: "#", label: "Emergency Service" }
  ];

  const socialLinks = [
    { 
      href: "https://www.linkedin.com/in/fixify-home-services-64698b378/", 
      icon: Linkedin, 
      label: "LinkedIn", 
      color: "hover:text-blue-600" 
    },
    { 
      href: "https://www.instagram.com/fixify_home_services/", 
      icon: Instagram, 
      label: "Instagram", 
      color: "hover:text-pink-500" 
    }
  ];

  const trustBadges = [
    { icon: Award, text: "Certified Technicians" },
    { icon: Shield, text: "Insured Service" },
    { icon: Clock, text: "24/7 Support" }
  ];

  return (
    <footer className="relative bg-white border-t border-gray-200">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-600 rounded-xl shadow-md">
                <Wrench className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold font-headline text-gray-900">
                  Fixify
                </span>
                <p className="text-xs text-blue-600 font-medium">Professional Care</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              India's most trusted appliance repair service. We bring expert solutions right to your doorstep with guaranteed satisfaction.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="h-4 w-4 text-blue-600" />
                <a href="tel:+919311322323" className="hover:text-blue-600 transition-colors">
                  9311322323
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="h-4 w-4 text-blue-600" />
                <a href="mailto:fixifyservices007@gmail.com" className="hover:text-blue-600 transition-colors">
                  fixifyservices007@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span>Pan India Service</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  <badge.icon className="h-3 w-3 text-blue-600" />
                  <span className="text-xs text-gray-700 font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-blue-600 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-blue-600 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    href={service.href} 
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Social */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 relative">
              Support
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-blue-600 rounded-full" />
            </h3>
            <ul className="space-y-3 mb-8">
              {support.map((item, index) => (
                <li key={index}>
                  <Link 
                    href={item.href} 
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <Link 
                    key={index}
                    href={social.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 bg-white hover:bg-blue-50 rounded-xl border border-gray-200 hover:border-blue-200 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
                  >
                    <social.icon className={`h-5 w-5 text-gray-600 ${social.color} transition-colors group-hover:scale-110 transform transition-transform`} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Stay Updated</h3>
              <p className="text-gray-600 mb-6">Get maintenance tips, exclusive offers, and service updates delivered to your inbox.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>© {currentYear} Fixify Inc. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Link href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
                Warranty
              </Link>
            </div>

            {/* Enhanced Made with Love section */}
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
              <span>in India by</span>
              <Link 
                href="https://github.com/abhscancode" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 ml-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-800 text-gray-700 hover:text-white rounded-lg transition-all duration-300 group hover:shadow-md relative overflow-hidden"
              >
                {/* Subtle background shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Animated GitHub icon with multiple effects */}
                <div className="relative">
                  <Github className="h-4 w-4 group-hover:scale-110 transition-all duration-300 animate-bounce group-hover:animate-spin" style={{animationDuration: '2s'}} />
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 h-4 w-4 bg-blue-400 rounded-full blur-sm opacity-0 group-hover:opacity-30 transition-opacity duration-300 animate-ping"></div>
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