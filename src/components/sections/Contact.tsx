'use client';

import { useState } from 'react';
import { SHOW_PHONE } from '@/lib/site-config'
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Zap, Shield, Award, Users } from 'lucide-react';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    location: '',
  });

  const validateINPhone = (v: string) => /^(\+?91)?0?[6-9]\d{9}$/.test(v.replace(/\s|-/g, ''));

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    if (!formData.name.trim()) {
      setStatus({ ok: false, text: 'Please enter your name.' });
      setIsSubmitting(false);
      return;
    }
    if (SHOW_PHONE && !validateINPhone(formData.phone)) {
      setStatus({ ok: false, text: 'Please enter a valid Indian contact number.' });
      setIsSubmitting(false);
      return;
    }
    if (!formData.location.trim()) {
      setStatus({ ok: false, text: 'Please provide your location.' });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: SHOW_PHONE ? formData.phone.trim() : undefined,
          email: formData.email.trim() || undefined,
          serviceType: formData.service || 'Contact Form Enquiry',
          address: formData.location.trim(),
          message: formData.message?.trim() || undefined,
          source: 'contact_section',
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || `Server error: ${res.status}`);

      setIsSubmitted(true);
      setStatus({ ok: true, text: 'Thanks! We’ll reply in ~15 min.' });
      setFormData({ name: '', email: '', phone: '', service: '', message: '', location: '' });
      setTimeout(() => setIsSubmitted(false), 4000);
    } catch (error) {
      setStatus({ ok: false, text: error instanceof Error ? error.message : 'Submission failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: { target: { name: string; value: string } }) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    ...(SHOW_PHONE ? [{
      icon: Phone,
      title: '24/7 Helpline',
      content: '9311322323',
      href: 'tel:9311322323',
      description: 'Immediate response',
    }] : []),
    {
      icon: Mail,
      title: 'Email Support',
      content: 'fixifyservices007@gmail.com',
      href: 'mailto:fixifyservices007@gmail.com',
      description: 'Replies within 1 hour',
    },
    {
      icon: MapPin,
      title: 'Service Coverage',
      content: 'Pan-India Service',
      href: '#',
      description: '500+ cities',
    },
    {
      icon: Clock,
      title: 'Availability',
      content: '365 Days Active',
      href: '#',
      description: 'Including holidays',
    },
  ];

  const services = [
    'AC Repair & Installation',
    'Refrigerator Service',
    'Washing Machine Repair',
    'Water Heater/Geyser Service',
    'Microwave Repair',
    'TV & Electronics',
    'Dishwasher Service',
    'Other Home Appliances',
  ];

  const trustIndicators = [
    { icon: Shield, text: 'Licensed & Insured Technicians' },
    { icon: Award, text: '5-Star Rated Service' },
    { icon: Users, text: '50,000+ Happy Customers' },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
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
      <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto max-w-7xl px-4 relative">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6 ring-1 ring-amber-300/60 shadow-sm">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500">
              <Zap className="w-3.5 h-3.5 text-black/80" />
            </span>
            15-min response
          </div>

          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Expert Help When You Need It
          </h2>

          <p className="mt-6 text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto">
            Join <span className="font-semibold text-amber-700">50,000+ satisfied customers</span> across India.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center gap-2 text-slate-800">
                <div className="p-2 rounded-lg text-black ring-1 ring-amber-200 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400">
                  <indicator.icon className="w-4 h-4" />
                </div>
                <span className="font-medium">{indicator.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <div className="space-y-8">
            {/* Image */}
            <div className="relative group">
              <div className="absolute -inset-4 rounded-2xl blur-xl opacity-30 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400" />
              <div className="relative bg-white rounded-xl p-2 shadow-xl ring-1 ring-slate-200">
                <Image
                  src="/images/fix11.jpg"
                  alt="Professional appliance repair technician at work"
                  width={700}
                  height={500}
                  className="rounded-lg object-cover w-full h-[300px] lg:h-[400px] group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute -top-3 -left-3 bg-white ring-1 ring-amber-200 text-slate-900 px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-semibold">Certified Professionals</div>
                </div>
                <div className="absolute -bottom-3 -right-3 text-black px-4 py-2 rounded-lg shadow-lg ring-1 ring-amber-200 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500">
                  <div className="text-sm font-semibold">24/7 Available</div>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/90 backdrop-blur-sm ring-1 ring-slate-200"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg text-black ring-1 ring-amber-200 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400">
                        <info.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 mb-1">{info.title}</p>
                        {info.href !== '#' ? (
                          <a
                            href={info.href}
                            className="text-amber-700 hover:text-amber-800 font-medium hover:underline block"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-amber-700 font-medium">{info.content}</p>
                        )}
                        <p className="text-sm text-slate-600 mt-1">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Service Guarantee */}
            <Card className="border-0 shadow-lg ring-1 ring-amber-200 bg-gradient-to-br from-amber-50 via-amber-50 to-amber-100">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg text-black ring-1 ring-amber-200 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Service Guarantee</h3>
                    <p className="text-slate-700">30-day warranty • Same-day service • Licensed & Insured</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm ring-1 ring-slate-200">
              <CardContent className="p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Service</h3>
                  <p className="text-slate-700">Fill the form — we’ll reply in ~15 min.</p>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">Request Submitted!</h4>
                    <p className="text-slate-700">Thanks! We’ll reply in ~15 min.</p>
                    {SHOW_PHONE && (
                    <div className="mt-6 p-4 rounded-lg ring-1 ring-amber-200 bg-gradient-to-br from-amber-50 via-amber-50 to-amber-100">
                      <p className="text-amber-800 font-medium">
                        Emergency? Call <a href="tel:9311322323" className="font-semibold hover:underline">9311322323</a>
                      </p>
                    </div>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-800 font-medium">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-800 font-medium">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {SHOW_PHONE && (
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-slate-800 font-medium">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                          required
                        />
                      </div>
                      )}
                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-slate-800 font-medium">Service Required</Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                        >
                          <option value="">Select service type</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-slate-800 font-medium">Your Location *</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="House/Flat, Street, Area, City, Pincode"
                        className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-slate-800 font-medium">Problem Description</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Describe the issue, any error codes, when it started, etc."
                        rows={4}
                        className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                      />
                    </div>

                    {status && (
                      <div
                        className={`rounded-lg px-4 py-3 text-sm border ${
                          status.ok
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-red-50 text-red-800 border-red-200'
                        }`}
                      >
                        {status.text}
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full text-black font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-700"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 mr-2 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}

                {SHOW_PHONE && (
                <div className="mt-6 p-4 rounded-lg ring-1 ring-amber-200 bg-gradient-to-br from-amber-50 via-amber-50 to-amber-100">
                  <p className="text-sm text-amber-800 text-center">
                    <strong>Emergency?</strong> Call{' '}
                    <a href="tel:9311322323" className="font-semibold hover:underline">
                      9311322323
                    </a>
                  </p>
                </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
