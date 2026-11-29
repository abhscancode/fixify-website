'use client'

import Image from 'next/image'
import { SHOW_PHONE } from '@/lib/site-config'
import { ArrowRight, MapPin, Wrench, Building2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMemo, useState } from 'react'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

export type HeroProps = {
  stats?: {
    jobsCompleted?: number
    citiesCovered?: number
    enterpriseClients?: number
    trustedBy?: string
  }
  services?: string[]
  locations?: string[]
}

const CATEGORIES = [
  { value: 'HOME_APPLIANCES', label: 'Book a service for Home Appliances' },
  { value: 'CCTV',            label: 'Book a service for CCTV' },
  { value: 'NETWORKING',      label: 'Book a service for Networking' },
  { value: 'AMC_PLAN',        label: 'Enquiry about AMC Plan' },
] as const

export function Hero({
  stats = { 
    jobsCompleted: 50000, 
    citiesCovered: 100, 
    enterpriseClients: 50, 
    trustedBy: "Extended Warranty Companies" 
  },
  services = [
    'AC Repair & Service',
    'Refrigerator Repair',
    'Washing Machine',
    'RO/Water Purifier',
    'Microwave/Oven',
    'Geyser/Water Heater',
  ],
  locations = [
    'Delhi NCR','Gurugram','Noida','Ghaziabad','Faridabad','Jaipur','Lucknow','Chandigarh','Dehradun',
  ],
}: HeroProps) {
  const formattedCount = (n?: number) => {
    if (!n) return '0'
    if (n >= 1000) return `${Math.floor(n / 1000)}K+`
    return n.toLocaleString('en-IN', { maximumFractionDigits: 0 })
  }

  const logos = useMemo(
    () => [
      { src: '/images/brand1.png', alt: 'Brand 1' },
      { src: '/images/brand2.png', alt: 'Brand 2' },
      { src: '/images/brand3.png', alt: 'Brand 3' },
      { src: '/images/brand4.png', alt: 'Brand 4' },
      { src: '/images/brand5.png', alt: 'Brand 5' },
      { src: '/images/brand6.png', alt: 'Brand 6' },
      { src: '/images/brand7.png', alt: 'Brand 7' },
      { src: '/images/brand8.png', alt: 'Brand 8' },

    ],
    []
  )

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [serviceType, setServiceType] = useState<string>('') // one of CATEGORIES values
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const validateINPhone = (v: string) => {
    const cleaned = v.replace(/\s|-/g, '')
    return /^(\+?91)?0?[6-9]\d{9}$/.test(cleaned)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)

    if (!name.trim()) return setStatus({ ok: false, text: 'Please enter your name.' })
    if (SHOW_PHONE && !validateINPhone(phone)) return setStatus({ ok: false, text: 'Please enter a valid Indian contact number.' })
    if (!SHOW_PHONE && !/^\S+@\S+\.\S+$/.test(email.trim())) return setStatus({ ok: false, text: 'Please enter a valid email address.' })
    if (!serviceType) return setStatus({ ok: false, text: 'Please select a service category.' })
    if (!address.trim()) return setStatus({ ok: false, text: 'Please provide your address or location.' })

    setSubmitting(true)
    try {
      const requestBody = {
        name: name.trim(),
        phone: SHOW_PHONE ? phone.trim() : undefined,
        email: SHOW_PHONE ? undefined : email.trim(),
        serviceType,
        address: address.trim(),
        message: message?.trim() || undefined,
        source: 'hero_modal',
      }

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(requestBody),
      })

      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || `Server error: ${res.status}`)

      setStatus({ ok: true, text: 'Thank you! Your request has been submitted successfully. We will contact you soon.' })
      setName(''); setPhone(''); setEmail(''); setServiceType(''); setAddress(''); setMessage('')
      setTimeout(() => { setOpen(false); setStatus(null) }, 3000)
    } catch (err) {
      setStatus({ ok: false, text: err instanceof Error ? err.message : 'Submission failed. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Background */}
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
      <div
        className="pointer-events-none absolute -z-10 right-[-12%] top-[8%] h-[70vmin] w-[70vmin] rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255,230,140,0.5), rgba(255,230,140,0.12), transparent)',
          filter: 'blur(6px)',
        }}
      />

      <div className="container relative mx-auto px-4 pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left */}
          <div className="text-center lg:text-left space-y-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span className="text-xs font-medium text-slate-800">
                Trusted, human experts — tech-enabled platform
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight text-slate-900">
              Home Appliance Service —
              <span className="font-extrabold"> Fast, Reliable, Nearby</span>
            </h1>
            <p className="text-base md:text-lg text-slate-700 max-w-2xl mx-auto lg:mx-0">
              Book verified technicians for AC, fridge, washer, RO and more. Upfront pricing, on-time
              arrival, and service warranty. No AI gimmicks — real people, real fixes.
            </p>

            {/* Quick service tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {services.map((s) => (
                <div
                  key={s}
                  className="text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 rounded-full px-3 py-1.5 ring-1 ring-amber-300/70 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-amber-700" />
                    {s}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats - Updated with new values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <Stat label="Jobs Completed" value={formattedCount(stats.jobsCompleted)} />
              <Stat label="Cities Covered" value={formattedCount(stats.citiesCovered)} />
              <Stat label="Enterprise Clients" value={formattedCount(stats.enterpriseClients)} />
            </div>
            
            {/* Additional trust indicator */}
            <div className="text-center lg:text-left">
              <p className="text-sm text-slate-600 bg-amber-50/50 rounded-xl px-4 py-3 ring-1 ring-amber-200/50">
                <span className="font-semibold text-slate-800">Trusted by 50+ enterprise clients</span> including Extended Warranty companies
              </p>
            </div>

            {/* CTA - Fixed button alignment and sizing */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl shadow-sm min-w-[180px]"
                onClick={() => setOpen(true)}
              >
                Book a Service <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-amber-500 hover:bg-amber-50 text-amber-700 font-semibold rounded-xl shadow-sm min-w-[180px]"
                asChild
              >
                <a href="/amc-partner">
                  Become a Partner <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right: image — show full image (no cropping) */}
          <div className="relative hidden lg:block">
            <div className="relative w-full max-w-[620px] mx-auto h-[520px] rounded-3xl bg-white ring-1 ring-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden">
              <Image
                src="/images/fix33.jpeg"
                alt="Expert technician providing professional appliance repair service"
                fill
                className="object-contain object-center"  // show complete image
                priority
                sizes="(min-width: 1024px) 620px, 100vw"
              />
            </div>
          </div>
        </div>

        {/* Locations marquee */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-center gap-2 text-slate-800 mb-3">
            <MapPin className="w-4 h-4 text-amber-700" />
            <span className="text-sm uppercase tracking-wide">We serve in</span>
          </div>
          <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200 bg-white">
            <div className="flex gap-6 py-3 animate-[marquee_22s_linear_infinite] will-change-transform">
              {locations.concat(locations).map((c, i) => (
                <div
                  key={`${c}-${i}`}
                  className="text-slate-900 text-sm bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 whitespace-nowrap"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Logos strip */}
        <div className="mt-10 md:mt-14">
          <div className="flex items-center gap-2 text-slate-900 mb-3">
            <Building2 className="w-4 h-4 text-amber-700" />
            <span className="text-sm uppercase tracking-wide">Companies associated with us</span>
          </div>

          <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200 bg-white px-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
            <div className="logos-track flex items-center gap-12 py-5 animate-[logos-marquee_26s_linear_infinite] will-change-transform" style={{ width: `${logos.length * 2 * (224 + 48)}px` }}> {/* 224px is width of each logo div, 48px is gap-12 */}
              {[...logos, ...logos].map((l, i) => (
                <div key={`${l.alt}-${i}`} className="shrink-0">
                  <div className="group relative h-16 md:h-20 w-44 md:w-56 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-xl bg-amber-50 ring-1 ring-amber-200 group-hover:bg-amber-100 transition" />
                    <div className="relative h-12 md:h-16 w-36 md:w-44">
                      <Image src={l.src} alt={l.alt} fill className="object-contain" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* keyframes */}
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
      <style jsx>{`
        @keyframes logos-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .logos-track { animation-play-state: paused !important; }
        }
      `}</style>

      {/* Booking Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-600" />
              Book a Service
            </DialogTitle>
            <DialogDescription>
              Share a few details and our team will connect with you shortly.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              {SHOW_PHONE ? (
              <div className="grid gap-2">
                <Label htmlFor="phone">Contact Number (India) *</Label>
                <Input
                  id="phone"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                />
                <p className="text-xs text-slate-500">
                  Format: +91 XXXXX XXXXX or 10-digit mobile starting 6–9
                </p>
              </div>
              ) : (
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-slate-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              )}

              <div className="grid gap-2">
                <Label>Service Category *</Label>
                <Select value={serviceType} onValueChange={setServiceType}>
                  <SelectTrigger className="border-slate-300 focus:border-amber-500 focus:ring-amber-500">
                    <SelectValue placeholder="Select service category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="address">Address / Location *</Label>
                <Textarea
                  id="address"
                  placeholder="House/Flat, Street, Area, City, Pincode"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={4}
                  required
                  className="border-slate-300 focus:border-amber-500 focus:ring-amber-500 resize-none"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="message">Additional Details (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Describe the issue, preferred time, etc."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="border-slate-300 focus:border-amber-500 focus:ring-amber-500 resize-none"
                />
              </div>
            </div>

            {status && (
              <div
                className={`rounded-lg px-4 py-3 text-sm border ${
                  status.ok
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-red-50 text-red-800 border-red-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  {status.ok ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">!</div>
                  )}
                  {status.text}
                </div>
              </div>
            )}

            <DialogFooter className="gap-3">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setOpen(false)}
                className="border-slate-300"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={submitting} 
                className="bg-amber-500 hover:bg-amber-600 text-black font-medium"
              >
                {submitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Submitting...
                  </div>
                ) : (
                  <>Submit Request</>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-200 px-4 py-3 text-center text-slate-900 shadow-sm">
      <div className="text-2xl font-bold leading-tight">{value}</div>
      <div className="text-xs uppercase tracking-wide text-slate-600">{label}</div>
    </div>
  )
}

export default Hero