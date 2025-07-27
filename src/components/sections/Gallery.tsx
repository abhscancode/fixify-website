'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const galleryItems = [
  { src: 'https://placehold.co/600x400.png', category: 'residential', hint: 'kitchen appliance' },
  { src: 'https://placehold.co/600x400.png', category: 'commercial', hint: 'commercial kitchen' },
  { src: 'https://placehold.co/600x400.png', category: 'residential', hint: 'laundry room' },
  { src: 'https://placehold.co/600x400.png', category: 'commercial', hint: 'industrial machine' },
  { src: 'https://placehold.co/600x400.png', category: 'residential', hint: 'air conditioner' },
  { src: 'https://placehold.co/600x400.png', category: 'commercial', hint: 'restaurant equipment' },
  { src: 'https://placehold.co/600x400.png', category: 'residential', hint: 'refrigerator repair' },
  { src: 'https://placehold.co/600x400.png', category: 'commercial', hint: 'hotel laundry' },
];

type Filter = 'all' | 'residential' | 'commercial';

export function Gallery() {
  const [filter, setFilter] = React.useState<Filter>('all');

  const filteredItems = filter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="bg-secondary py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Work in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From residential kitchens to large commercial facilities, see the quality and diversity of our field service operations.
          </p>
        </div>
        <div className="mt-12 flex justify-center gap-4">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'residential' ? 'default' : 'outline'}
            onClick={() => setFilter('residential')}
          >
            Residential
          </Button>
          <Button
            variant={filter === 'commercial' ? 'default' : 'outline'}
            onClick={() => setFilter('commercial')}
          >
            Commercial
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map((item, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={item.src}
                alt={`Gallery image ${index + 1}`}
                width={600}
                height={400}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                data-ai-hint={item.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
