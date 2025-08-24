'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    company: 'Homeowner, Mumbai',
    avatar: 'PS',
    rating: 5,
    text: "Fixify's AI diagnostic was spot on! The technician knew exactly what was wrong with my fridge before he even arrived. The service was incredibly fast and professional.",
  },
  {
    name: 'Amit Singh',
    company: 'Restaurant Owner, Delhi',
    avatar: 'AS',
    rating: 5,
    text: "The predictive maintenance has been a game-changer for our kitchen. We've had zero downtime with our commercial ovens since signing up with Fixify. Highly recommended!",
  },
  {
    name: 'Sunita Rao',
    company: 'Property Manager, Bangalore',
    avatar: 'SR',
    rating: 5,
    text: 'Managing repairs for multiple properties is a challenge, but Fixify makes it easy. Their automated scheduling and clear communication are top-notch. A true partner.',
  },
  {
    name: 'Rajesh Kumar',
    company: 'Tech Startup, Hyderabad',
    avatar: 'RK',
    rating: 5,
    text: 'The 24/7 support and quick response time saved us during a critical AC breakdown. Fixify understands the urgency of business operations.',
  },
  {
    name: 'Meera Patel',
    company: 'Homeowner, Pune',
    avatar: 'MP',
    rating: 5,
    text: 'Transparent pricing, skilled technicians, and excellent follow-up service. Fixify has become our go-to for all appliance maintenance needs.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28 overflow-hidden">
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
      <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto max-w-7xl px-4 relative">
        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6 ring-1 ring-amber-300/60 shadow-sm">
            <Star className="w-4 h-4 text-amber-600 fill-amber-400" />
            Customer Stories
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            What Our Customers Say
          </h2>
          <p className="mt-6 text-xl text-slate-700 leading-relaxed">
            Real stories from satisfied clients across India who trust Fixify for their appliance care needs.
          </p>

          {/* Stats */}
          <div className="flex justify-center items-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">4.9/5</div>
              <div className="flex justify-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <div className="text-sm text-slate-600 mt-1">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">50,000+</div>
              <div className="text-sm text-slate-600 mt-1">Happy Customers</div>
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="mt-16">
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="mx-auto w-full max-w-6xl"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full">
                    <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white ring-1 ring-slate-200">
                      <CardContent className="flex h-full flex-col p-6 relative">
                        {/* Quote Icon */}
                        <div className="absolute top-4 right-4 opacity-10">
                          <Quote className="w-6 h-6 text-amber-600" />
                        </div>

                        {/* Rating */}
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                          ))}
                        </div>

                        {/* Testimonial Text */}
                        <div className="flex-1">
                          <p className="text-slate-700 leading-relaxed">
                            "{testimonial.text}"
                          </p>
                        </div>

                        {/* Author Info */}
                        <div className="mt-6 flex items-center gap-3">
                          <div className="relative">
                            <Avatar className="w-10 h-10 ring-2 ring-amber-100">
                              <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                              <AvatarFallback className="bg-amber-600 text-white font-semibold text-sm">
                                {testimonial.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900">{testimonial.name}</p>
                            <p className="text-sm text-slate-600">{testimonial.company}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="relative left-0 top-0 translate-y-0 bg-white hover:bg-amber-50 border-2 border-amber-100 hover:border-amber-200 text-slate-700 hover:text-amber-700 shadow-md" />
              <CarouselNext className="relative right-0 top-0 translate-y-0 bg-white hover:bg-amber-50 border-2 border-amber-100 hover:border-amber-200 text-slate-700 hover:text-amber-700 shadow-md" />
            </div>
          </Carousel>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-6 py-3 rounded-full font-semibold transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg ring-1 ring-amber-300">
            Join 50,000+ Happy Customers
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
