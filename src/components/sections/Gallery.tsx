'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Home, Building2, Grid3X3, Camera, Eye, Award, Users, MapPin } from 'lucide-react';

const galleryItems = [
  { 
    src: '/images/fix3.jpg', 
    category: 'residential', 
    hint: 'kitchen appliance',
    title: 'Kitchen Appliance Repair',
    description: 'Professional residential kitchen appliance maintenance and repair services.',
    location: 'Mumbai, Maharashtra'
  },
  {
    src: '/images/fixyimage1.jpg',
    category: 'residential',
    hint: 'home appliance repair',
    title: 'General Home Appliance Repair',
    description: 'Expert repair services for various home appliances.',
    location: 'Delhi, NCR'
  },
  {
    src: '/images/fix17.png',
    category: 'residential',
    hint: 'appliance service',
    title: 'Appliance Service Check',
    description: 'Routine maintenance and service checks for household appliances.',
    location: 'Bangalore, Karnataka'
  },
  { 
    src: '/images/fix4.jpg', 
    category: 'commercial', 
    hint: 'commercial kitchen',
    title: 'Commercial Kitchen Service',
    description: 'Large-scale commercial kitchen equipment maintenance and optimization.',
    location: 'Delhi, NCR'
  },
  { 
    src: '/images/fix10.jpg', 
    category: 'residential', 
    hint: 'laundry room',
    title: 'Laundry Solutions',
    description: 'Comprehensive washer and dryer repair and maintenance services.',
    location: 'Bangalore, Karnataka'
  },
  { 
    src: '/images/fix11.jpg', 
    category: 'commercial', 
    hint: 'industrial machine',
    title: 'Industrial Equipment',
    description: 'Heavy-duty industrial machinery maintenance and troubleshooting.',
    location: 'Chennai, Tamil Nadu'
  },
  {
    src: '/images/fix8.jpg',
    category: 'commercial',
    hint: 'industrial repair',
    title: 'Industrial System Repair',
    description: 'Complex repairs for industrial systems and machinery.',
    location: 'Pune, Maharashtra'
  },
  {
    src: '/images/fix9.jpg',
    category: 'commercial',
    hint: 'facility maintenance',
    title: 'Commercial Facility Maintenance',
    description: 'Comprehensive maintenance services for commercial facilities.',
    location: 'Hyderabad, Telangana'
  },
  { 
    src: '/images/fix12.jpg', 
    category: 'residential', 
    hint: 'air conditioner',
    title: 'HVAC System Service',
    description: 'Complete air conditioning system repair and maintenance solutions.',
    location: 'Hyderabad, Telangana'
  },
  { 
    src: '/images/fix13.jpg', 
    category: 'commercial', 
    hint: 'restaurant equipment',
    title: 'Restaurant Equipment',
    description: 'Specialized food service equipment repair and maintenance programs.',
    location: 'Pune, Maharashtra'
  },
  { 
    src: '/images/fix14.jpg', 
    category: 'residential', 
    hint: 'refrigerator repair',
    title: 'Refrigeration Service',
    description: 'Expert refrigerator and freezer repair with genuine parts guarantee.',
    location: 'Kolkata, West Bengal'
  },
  {
    src: '/images/fix5.jpg',
    category: 'residential',
    hint: 'electronic repair',
    title: 'Electronic Device Repair',
    description: 'Repair services for various household electronic devices.',
    location: 'Chennai, Tamil Nadu'
  },
  {
    src: '/images/fix6.jpg',
    category: 'commercial',
    hint: 'office equipment',
    title: 'Office Equipment Service',
    description: 'Maintenance and repair of office machinery and equipment.',
    location: 'Mumbai, Maharashtra'
  },
  { 
    src: '/images/fix2.jpg', 
    category: 'commercial', 
    hint: 'hotel laundry',
    title: 'Hotel Laundry Systems',
    description: 'Commercial laundry equipment service for hospitality industry.',
    location: 'Goa, India'
  },
];

type Filter = 'all' | 'residential' | 'commercial';

export function Gallery() {
  const [filter, setFilter] = React.useState<Filter>('all');
  const [selectedImage, setSelectedImage] = React.useState<number | null>(null);

  const filteredItems = filter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  const filterButtons = [
    { 
      value: 'all' as Filter, 
      label: 'All Projects', 
      icon: <Grid3X3 className="w-4 h-4" />, 
      count: galleryItems.length 
    },
    { 
      value: 'residential' as Filter, 
      label: 'Residential', 
      icon: <Home className="w-4 h-4" />, 
      count: galleryItems.filter(item => item.category === 'residential').length 
    },
    { 
      value: 'commercial' as Filter, 
      label: 'Commercial', 
      icon: <Building2 className="w-4 h-4" />, 
      count: galleryItems.filter(item => item.category === 'commercial').length 
    },
  ];

  const stats = [
    { icon: <Award className="h-5 w-5 text-blue-600" />, value: '500+', label: 'Projects Completed' },
    { icon: <Users className="h-5 w-5 text-blue-600" />, value: '98%', label: 'Client Satisfaction' },
    { icon: <MapPin className="h-5 w-5 text-blue-600" />, value: '15K+', label: 'Locations Served' },
  ];

  return (
    <section id="gallery" className="relative py-24 bg-white overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-50 rounded-full blur-2xl opacity-40"></div>
        <div className="absolute bottom-32 left-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center mb-16 animate-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
            <Camera className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Portfolio</span>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-gray-900 mb-6">
            Our Work Speaks
            <span className="block text-blue-600">for Itself</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            From residential homes to large commercial facilities, explore our comprehensive portfolio of successful field service operations across India.
          </p>
        </div>

        {/* Professional Filter Buttons */}
        <div className="flex justify-center mb-16 animate-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="inline-flex p-1 rounded-xl bg-gray-100 shadow-sm">
            {filterButtons.map((button) => (
              <Button
                key={button.value}
                variant="ghost"
                onClick={() => setFilter(button.value)}
                className={cn(
                  "relative px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2 text-sm font-medium",
                  filter === button.value
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white"
                )}
              >
                {button.icon}
                <span>{button.label}</span>
                <span className={cn(
                  "ml-1 px-2 py-0.5 rounded-full text-xs font-medium",
                  filter === button.value
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 text-gray-600"
                )}>
                  {button.count}
                </span>
              </Button>
            ))}
          </div>
        </div>

        {/* Professional Gallery Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-16">
          {filteredItems.map((item, index) => (
            <div 
              key={`${item.src}-${filter}`}
              className="group relative bg-white rounded-xl shadow-md hover:shadow-xl border border-gray-200 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2 cursor-pointer overflow-hidden animate-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              {/* Category Badge */}
              <div className={cn(
                "absolute top-3 left-3 px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm z-20 transition-all duration-300",
                item.category === 'residential'
                  ? "bg-blue-600/90 text-white"
                  : "bg-gray-900/90 text-white"
              )}>
                {item.category === 'residential' ? (
                  <Home className="w-3 h-3 inline mr-1" />
                ) : (
                  <Building2 className="w-3 h-3 inline mr-1" />
                )}
                {item.category}
              </div>

              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-105"
                  data-ai-hint={item.hint}
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* View Button */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30">
                  <Eye className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-headline text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Professional hover indicator */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Professional Stats Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center mb-10">
              <h3 className="font-headline text-2xl font-bold text-gray-900 mb-4">
                Delivering Excellence Nationwide
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our track record speaks to our commitment to quality service and customer satisfaction across diverse project types and locations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="group text-center animate-in slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: `${(index + 8) * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300 mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-in slide-in-from-bottom-4 duration-700 delay-700">
          <div className="bg-blue-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="font-headline text-2xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Whether you need residential or commercial field services, our expert team is ready to deliver exceptional results for your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl">
                Schedule Service
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300">
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal - Simple Implementation */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src={filteredItems[selectedImage]?.src || ''}
                  alt={filteredItems[selectedImage]?.title || ''}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-semibold text-gray-900 mb-2">
                  {filteredItems[selectedImage]?.title}
                </h3>
                <p className="text-gray-600 mb-3">
                  {filteredItems[selectedImage]?.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>{filteredItems[selectedImage]?.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}