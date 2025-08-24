'use client';

import * as React from 'react';
import Image from 'next/image';

export function Gallery() {
  return (
    <section id="gallery" className="relative py-20 md:py-24 overflow-hidden">
      {/* Match Hero.tsx background style */}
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

      <div className="container relative mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60">
            <span className="text-xs font-medium text-slate-800">Our Gallery</span>
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-slate-900">
            Craftsmanship on Display
          </h2>
          <p className="mt-3 text-slate-700">
            A quick look at our recent work and the people behind it.
          </p>
        </div>

        {/* Two-image showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 */}
          <figure className="group relative rounded-3xl bg-white ring-1 ring-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="relative w-full h-[360px] md:h-[460px]">
              <Image
                src="/images/galleryimage.png"
                alt="Fixify gallery highlight"
                fill
                className="object-contain object-center"
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
              />
            </div>
            <figcaption className="p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-slate-900">
                Multi-brand Appliance Repairs
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-slate-700">
                Glimpses from our recent on-site visits across homes and offices.
              </p>
            </figcaption>
          </figure>

          {/* Card 2 */}
          <figure className="group relative rounded-3xl bg-white ring-1 ring-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="relative w-full h-[360px] md:h-[460px]">
              <Image
                src="/images/fix32.jpeg"
                alt="Fixify technician at work"
                fill
                className="object-contain object-center"
                sizes="(min-width: 1024px) 600px, 100vw"
              />
            </div>
            <figcaption className="p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-slate-900">
                Professional Technicians
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-slate-700">
                Skilled experts, genuine parts, and a focus on safety & reliability.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
