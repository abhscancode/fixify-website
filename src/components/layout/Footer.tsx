import Link from 'next/link';
import { Wrench, Twitter, Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Heart, Award, Shield, Clock } from 'lucide-react';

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
    { href: "#", icon: Twitter, label: "Twitter", color: "hover:text-blue-500" },
    { href: "#", icon: Facebook, label: "Facebook", color: "hover:text-blue-600" },
    { href: "#", icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-700" },
    { href: "#", icon: Instagram, label: "Instagram", color: "hover:text-pink-500" }
  ];

  const trustBadges = [
    { icon: Award, text: "Certified Technicians" },
    { icon: Shield, text: "Insured Service" },
    { icon: Clock, text: "24/7 Support" }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-t border-orange-200/50">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 left-1/4 w-20 h-20 bg-orange-200/30 rounded-full blur-xl"></div>
        <div className="absolute top-20 right-1/3 w-16 h-16 bg-amber-200/40 rounded-full blur-lg"></div>
        <div className="absolute bottom-20 left-1/2 w-24 h-24 bg-yellow-200/20 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl shadow-lg">
                <Wrench className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold font-headline bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  Fixify
                </span>
                <p className="text-xs text-orange-600/70 font-medium">Professional Care</p>
              </div>
            </div>
            <p className="text-amber-800/80 leading-relaxed mb-6 text-sm">
              India's most trusted appliance repair service. We bring expert solutions right to your doorstep with guaranteed satisfaction.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-amber-700/80">
                <Phone className="h-4 w-4 text-orange-500" />
                <a href="tel:9311051081" className="text-sm hover:text-orange-600 transition-colors">
                  9311051081
                </a>
              </div>
              <div className="flex items-center gap-3 text-amber-700/80">
                <Mail className="h-4 w-4 text-orange-500" />
                <a href="mailto:fixifyservices007@gmail.com" className="text-sm hover:text-orange-600 transition-colors">
                  fixifyservices007@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-amber-700/80">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="text-sm">Pan India Service</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1 bg-white/60 px-2 py-1 rounded-full border border-orange-200/50">
                  <badge.icon className="h-3 w-3 text-orange-500" />
                  <span className="text-xs text-amber-800 font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-amber-900 mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-amber-700/80 hover:text-orange-600 transition-colors duration-200 text-sm font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-amber-900 mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    href={service.href} 
                    className="text-amber-700/80 hover:text-orange-600 transition-colors duration-200 text-sm font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Social */}
          <div>
            <h3 className="text-lg font-semibold text-amber-900 mb-6 relative">
              Support
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"></span>
            </h3>
            <ul className="space-y-3 mb-8">
              {support.map((item, index) => (
                <li key={index}>
                  <Link 
                    href={item.href} 
                    className="text-amber-700/80 hover:text-orange-600 transition-colors duration-200 text-sm font-medium hover:translate-x-1 transform transition-transform inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="text-sm font-semibold text-amber-900 mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <Link 
                    key={index}
                    href={social.href} 
                    aria-label={social.label}
                    className="p-3 bg-white/70 hover:bg-white rounded-xl border border-orange-200/50 hover:border-orange-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
                  >
                    <social.icon className={`h-5 w-5 text-amber-600 ${social.color} transition-colors group-hover:scale-110 transform transition-transform`} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-orange-200/50">
          <div className="bg-gradient-to-r from-orange-100/80 to-amber-100/80 rounded-2xl p-8 border border-orange-200/30">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-amber-900 mb-2">Stay Updated</h3>
              <p className="text-amber-700/80 mb-6 text-sm">Get maintenance tips, exclusive offers, and service updates delivered to your inbox.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl border border-orange-200 bg-white/80 text-amber-900 placeholder-amber-600/60 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent text-sm"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-orange-200/50">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2 text-amber-700/70 text-sm">
              <span>© {currentYear} Fixify Inc. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <Link href="#" className="text-amber-700/70 hover:text-orange-600 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-amber-700/70 hover:text-orange-600 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-amber-700/70 hover:text-orange-600 transition-colors">
                Warranty
              </Link>
            </div>

            <div className="flex items-center gap-2 text-amber-700/70 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span> by Abhs in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}