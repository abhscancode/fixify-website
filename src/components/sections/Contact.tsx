'use client';

import { useState } from 'react';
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
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
 message: '',
    location: '' // Added location field
  });

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Create form data for email submission
      const emailData = {
        to: 'gautamabhishek188@gmail.com',
        subject: `New Service Request - ${formData.service || 'General Inquiry'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center;">
              <h1>New Service Request</h1>
            </div>
            <div style="padding: 20px; background: #f9f9f9;">
              <h2 style="color: #333;">Customer Details</h2>
              <p><strong>Name:</strong> ${formData.name}</p>
              <p><strong>Email:</strong> ${formData.email}</p>
              <p><strong>Phone:</strong> ${formData.phone}</p>
 <p><strong>Location:</strong> ${formData.location || 'Not specified'}</p> {/* Added location to email */}
 <p><strong>Service Needed:</strong> ${formData.service || 'Not specified'}</p>
              
              <h2 style="color: #333; margin-top: 30px;">Problem Description</h2>
              <div style="background: white; padding: 15px; border-left: 4px solid #667eea; margin: 10px 0;">
                ${formData.message || 'No additional details provided.'}
              </div>
              
              <div style="margin-top: 30px; padding: 15px; background: #e3f2fd; border-radius: 5px;">
                <p style="margin: 0; color: #1976d2;"><strong>Action Required:</strong> Please contact the customer within 15 minutes for optimal service experience.</p>
              </div>
            </div>
          </div>
        `
      };

      // Here you would typically make an API call to your backend
      // For now, we'll simulate the submission
      console.log('Form submitted:', emailData);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
 message: '',
        location: '' // Clear location field
      });
      
      setTimeout(() => setIsSubmitted(false), 4000);
    } catch (error) {
      console.error('Submission error:', error);
      // Handle error - you might want to show an error message
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "24/7 Emergency Line",
      content: "9311322323",
      href: "tel:9311322323",
      description: "Immediate response guaranteed*",
      gradient: "from-red-500 to-orange-500"
    },
    {
      icon: Mail,
      title: "Email Support",
      content: "fixifyservices007@gmail.com",
      href: "mailto:fixifyservices007@gmail.com",
      description: "Response within 1 hour",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: MapPin,
      title: "Service Coverage",
      content: "Pan-India Service",
      href: "#",
      description: "500+ cities covered",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Clock,
      title: "Availability",
      content: "365 Days Active",
      href: "#",
      description: "Including holidays",
      gradient: "from-purple-500 to-pink-500"
    }
  ];

  const services = [
    "AC Repair & Installation",
    "Refrigerator Service",
    "Washing Machine Repair",
    "Water Heater/Geyser Service",
    "Microwave Repair",
    "TV & Electronics",
    "Dishwasher Service",
    "Other Home Appliances"
  ];

  const trustIndicators = [
    { icon: Shield, text: "Licensed & Insured Technicians" },
    { icon: Award, text: "5-Star Rated Service" },
    { icon: Users, text: "50,000+ Happy Customers" }
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Clean Background */}
      <div className="absolute inset-0 bg-white" />
      
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}} />
      </div>
      
      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto max-w-7xl px-4 relative">
        {/* Enhanced Header Section */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-100 shadow-sm">
            <Zap className="w-4 h-4" />
            15-Minute Response Guarantee
          </div>
          
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            Expert Help When You Need It
          </h2>
          
          <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Join <span className="font-semibold text-blue-600">50,000+ satisfied customers</span> who trust our 
            certified technicians for reliable appliance solutions across India.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-700">
                <div className="p-2 bg-blue-600 rounded-lg text-white">
                  <indicator.icon className="w-4 h-4" />
                </div>
                <span className="font-medium">{indicator.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Enhanced Left Column */}
          <div className="space-y-8">
            {/* Professional image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-100 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative bg-white rounded-xl p-2 shadow-xl border border-gray-100">
                <Image
                  src="/images/fix11.jpg"
                  alt="Professional appliance repair technician at work"
                  width={700}
                  height={500}
                  className="rounded-lg object-cover shadow-lg w-full h-[300px] lg:h-[400px] group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute -top-3 -left-3 bg-white border-2 border-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-semibold">Certified Professionals</div>
                </div>
                <div className="absolute -bottom-3 -right-3 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-semibold">24/7 Available</div>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-600 rounded-lg text-white">
                        <info.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 mb-1">{info.title}</p>
                        {info.href !== "#" ? (
                          <a 
                            href={info.href} 
                            className="text-blue-600 hover:text-blue-700 font-medium hover:underline block"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-blue-600 font-medium">{info.content}</p>
                        )}
                        <p className="text-sm text-gray-500 mt-1">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Service Guarantee */}
            <Card className="border-0 shadow-lg bg-blue-50 border border-blue-100">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600 rounded-lg text-white">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Service Guarantee</h3>
                    <p className="text-gray-600">30-day warranty • Same-day service • Licensed & Insured</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm border border-gray-100">
              <CardContent className="p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Service</h3>
                  <p className="text-gray-600">Fill out the form and we'll get back to you within 15 minutes</p>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted!</h4>
                    <p className="text-gray-600">
                      Thank you! Our team will contact you within 15 minutes to discuss your service needs.
                    </p>
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <p className="text-blue-800 font-medium">
                        Emergency? Call <a href="tel:9311322323" className="font-semibold hover:underline">9311322323</a> now
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-700 font-medium">Full Name *</Label>
                        <Input 
                          id="name" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name" 
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700 font-medium">Email Address *</Label>
                        <Input 
                          id="email" 
                          name="email"
                          type="email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com" 
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-700 font-medium">Phone Number *</Label>
                        <Input 
                          id="phone" 
                          name="phone"
                          type="tel" 
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210" 
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-gray-700 font-medium">Service Required</Label>
                        <select 
                          id="service" 
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select service type</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* New Location Field */}
                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-gray-700 font-medium">Your Location *</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., City, State, or Locality"
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-gray-700 font-medium">Problem Description</Label>
                      <Textarea 
                        id="message" 
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Please describe the issue in detail - what's happening, any error messages, when it started, etc." 
                        rows={4}
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Submitting Request...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message & Get Quote
                        </>
                      )}
                    </Button>
                  </form>
                )}

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-800 text-center">
                    <strong>Emergency?</strong> Call us directly at{' '}
                    <a href="tel:9311322323" className="font-semibold hover:underline">9311322323</a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}