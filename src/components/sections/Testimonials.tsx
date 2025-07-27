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

const testimonials = [
  {
    name: 'Priya Sharma',
    company: 'Homeowner, Mumbai',
    avatar: 'PS',
    text: "Fixify's AI diagnostic was spot on! The technician knew exactly what was wrong with my fridge before he even arrived. The service was incredibly fast and professional.",
  },
  {
    name: 'Amit Singh',
    company: 'Restaurant Owner, Delhi',
    avatar: 'AS',
    text: 'The predictive maintenance has been a game-changer for our kitchen. We\'ve had zero downtime with our commercial ovens since signing up with Fixify. Highly recommended!',
  },
  {
    name: 'Sunita Rao',
    company: 'Property Manager, Bangalore',
    avatar: 'SR',
    text: 'Managing repairs for multiple properties is a challenge, but Fixify makes it easy. Their automated scheduling and clear communication are top-notch. A true partner.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from satisfied clients across India who trust Fixify for their appliance care needs.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mt-16 w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2">
                  <Card className="h-full">
                    <CardContent className="flex h-full flex-col justify-between p-6">
                      <p className="italic">"{testimonial.text}"</p>
                      <div className="mt-6 flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
