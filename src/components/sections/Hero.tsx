'use client'

import Image from 'next/image'
import { ArrowRight, MapPin, Wrench, Building2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMemo } from 'react'

export type HeroProps = {
  stats?: {
    servicesCompleted?: number
    citiesCovered?: number
    technicians?: number
    years?: number
  }
  services?: string[]
  locations?: string[]
}

export function Hero({
  stats = { servicesCompleted: 12745, citiesCovered: 38, technicians: 220, years: 7 },
  services = [
    'AC Repair & Service',
    'Refrigerator Repair',
    'Washing Machine',
    'RO/Water Purifier',
    'Microwave/Oven',
    'Geyser/Water Heater',
  ],
  locations = [
    'Delhi NCR',
    'Gurugram',
    'Noida',
    'Ghaziabad',
    'Faridabad',
    'Jaipur',
    'Lucknow',
    'Chandigarh',
    'Dehradun',
  ],
}: HeroProps) {
  const formattedCount = (n?: number) =>
    (n ?? 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })

  const logos = useMemo(
    () => [
      { src: '/images/brand1.png', alt: 'Brand 1' },
      { src: '/images/brand2.png', alt: 'Brand 2' },
      { src: '/images/brand3.png', alt: 'Brand 3' },
      { src: '/images/brand4.png', alt: 'Brand 4' },
      { src: '/images/brand5.png', alt: 'Brand 5' },
    ],
    []
  )

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Softer background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_20%_20%,rgba(59,130,246,0.25),transparent_60%),radial-gradient(50%_50%_at_80%_0%,rgba(99,102,241,0.2),transparent_60%),linear-gradient(180deg,#1e293b_0%,#1e293b_40%,#0f172a_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.25) 1px, transparent 0)', backgroundSize: '28px 28px' }} />

      <div className="container relative mx-auto px-4 pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: Service-first copy */}
          <div className="text-center lg:text-left space-y-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span className="text-xs font-medium text-white/90">Trusted, human experts — tech‑enabled platform</span>
            </div>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight text-white">
              Home Appliance Service — Fast, Reliable, Nearby
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto lg:mx-0">
              Book verified technicians for AC, fridge, washer, RO and more. Upfront pricing, on‑time arrival, and service warranty. No AI gimmicks — real people, real fixes.
            </p>

            {/* Quick service tags */}
            <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {services.map((s) => (
                <li key={s} className="text-sm text-white/90 bg-white/10 hover:bg-white/15 rounded-full px-3 py-1.5 ring-1 ring-white/15 transition">
                  <span className="inline-flex items-center gap-2"><Wrench className="w-4 h-4" />{s}</span>
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <Stat label="Services Done" value={formattedCount(stats.servicesCompleted)} />
              <Stat label="Cities" value={formattedCount(stats.citiesCovered)} />
              <Stat label="Technicians" value={formattedCount(stats.technicians)} />
              <Stat label="Years Experience" value={formattedCount(stats.years)} />
            </div>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl">
                Book a Service <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <a href="#contact" className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white px-6 py-3 text-base">
                Get a Free Quote
              </a>
            </div>
          </div>

          {/* Right: Decorative technician image */}
          <div className="pointer-events-none relative hidden lg:block opacity-90">
            <div className="relative w-[600px] h-[460px]">
              <Image src="/images/fix15.jpg" alt="Expert technician at work" fill className="rounded-3xl shadow-2xl object-cover ring-1 ring-white/20" />
            </div>
          </div>
        </div>

        {/* Locations marquee */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-center gap-2 text-white/80 mb-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wide">We serve in</span>
          </div>
          <div className="relative overflow-hidden rounded-xl ring-1 ring-white/15 bg-white/10">
            <ul className="flex gap-6 py-3 animate-[marquee_22s_linear_infinite] will-change-transform">
              {locations.concat(locations).map((c, i) => (
                <li key={`${c}-${i}`} className="text-white/90 text-sm bg-white/10 px-3 py-1.5 rounded-full border border-white/15 whitespace-nowrap">{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Logos grid */}
      {/* Logos strip (clean marquee) */}
<div className="mt-10 md:mt-14">
  <div className="flex items-center gap-2 text-white/80 mb-3">
    <Building2 className="w-4 h-4" />
    <span className="text-sm uppercase tracking-wide">Companies associated with us</span>
  </div>

  <div className="relative overflow-hidden rounded-xl ring-1 ring-white/10 bg-white/[0.06] px-2">
    {/* edge fades */}
    <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-900/60 to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-900/60 to-transparent" />

    {/* marquee track */}
    <ul className="logos-track flex items-center gap-12 py-5 animate-[logos-marquee_26s_linear_infinite] will-change-transform">
      {[...logos, ...logos].map((l, i) => (
        <li key={`${l.alt}-${i}`} className="shrink-0">
          {/* clean, larger logo tile (no heavy box) */}
          <div className="group relative h-16 md:h-20 w-44 md:w-56 flex items-center justify-center">
            <div className="absolute inset-0 rounded-xl bg-white/[0.04] ring-1 ring-white/10 group-hover:bg-white/[0.06] transition" />
            <div className="relative h-12 md:h-16 w-36 md:w-44">
              <Image src={l.src} alt={l.alt} fill className="object-contain" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  </div>
</div>


      </div>

      {/* keyframes for marquee */}
      <style jsx>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <style jsx>{`
  @keyframes logos-marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  /* Pause for users who prefer reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .logos-track { animation-play-state: paused !important; }
  }
`}</style>

    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    
    <div className="rounded-2xl bg-white/10 ring-1 ring-white/15 px-4 py-3 text-center text-white">
      <div className="text-2xl font-bold leading-tight">{value}</div>
      <div className="text-xs uppercase tracking-wide text-white/70">{label}</div>
    </div>
  )
}

export default Hero
