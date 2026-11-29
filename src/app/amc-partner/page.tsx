'use client'

import { useState } from 'react'
import { SHOW_PHONE } from '@/lib/site-config'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ShieldCheck, Wrench } from 'lucide-react'

const CATEGORIES = [
  { value: 'HOME_APPLIANCES', label: 'Partner for service for Home Appliances' },
  { value: 'CCTV', label: 'CCTV' },
  { value: 'NETWORKING', label: 'Networking' },
  { value: 'AMC_PLAN', label: 'AMC Plan' },
] as const

export default function AmcPartnerPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState<string>('')
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const validateINPhone = (v: string) => /^(\+?91)?0?[6-9]\d{9}$/.test(v.replace(/\s|-/g, ''))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)
    if (!name.trim()) return setStatus({ ok: false, text: 'Please enter your name.' })
    if (SHOW_PHONE && !validateINPhone(phone)) return setStatus({ ok: false, text: 'Please enter a valid Indian contact number.' })
    if (!SHOW_PHONE && !/^\S+@\S+\.\S+$/.test(email.trim())) return setStatus({ ok: false, text: 'Please enter a valid email address.' })
    if (!category) return setStatus({ ok: false, text: 'Please select a partner category.' })
    if (!address.trim()) return setStatus({ ok: false, text: 'Please provide your address or location.' })

    setSubmitting(true)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: SHOW_PHONE ? phone.trim() : undefined,
          email: SHOW_PHONE ? undefined : email.trim(),
          serviceType: category, // same field as Hero
          address: address.trim(),
          message: message?.trim() || undefined,
          source: 'amc_partner_page',
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || `Server error: ${res.status}`)

      setStatus({ ok: true, text: 'Thanks for your interest! Our team will contact you to onboard as a partner.' })
      setName(''); setPhone(''); setEmail(''); setCategory(''); setAddress(''); setMessage('')
    } catch (err) {
      setStatus({ ok: false, text: err instanceof Error ? err.message : 'Submission failed. Please try again.' })
    } finally { setSubmitting(false) }
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <header className="max-w-3xl mx-auto mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60">
          <Wrench className="w-4 h-4 text-amber-700" />
          <span className="text-xs font-medium text-slate-800">Partner with Fixify</span>
        </div>
        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-slate-900">Become an Partner</h1>
        <p className="mt-2 text-slate-700">Tell us what you specialise in and where you operate. We will get in touch to complete onboarding.</p>
      </header>

      <section className="max-w-3xl mx-auto bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required className="border-slate-300 focus:border-amber-500 focus:ring-amber-500" />
            </div>
            {SHOW_PHONE ? (
            <div className="grid gap-2">
              <Label htmlFor="phone">Contact Number (India) *</Label>
              <Input id="phone" inputMode="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} required className="border-slate-300 focus:border-amber-500 focus:ring-amber-500" />
            </div>
            ) : (
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="border-slate-300 focus:border-amber-500 focus:ring-amber-500" />
            </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label>Partner Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="border-slate-300 focus:border-amber-500 focus:ring-amber-500">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="address">Address / Location *</Label>
            <Textarea id="address" placeholder="Office/Shop, Street, Area, City, Pincode" value={address} onChange={(e) => setAddress(e.target.value)} rows={4} required className="border-slate-300 focus:border-amber-500 focus:ring-amber-500 resize-none" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="message">Additional Details (Optional)</Label>
            <Textarea id="message" placeholder="Experience, service brands you handle, coverage areas, etc." value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="border-slate-300 focus:border-amber-500 focus:ring-amber-500 resize-none" />
          </div>

          {status && (
            <div className={`rounded-lg px-4 py-3 text-sm border ${status.ok ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
              <div className="flex items-center gap-2">
                {status.ok ? <ShieldCheck className="w-4 h-4 text-emerald-600" /> : <div className="w-4 h-4 rounded-full bg-red-600 text-white text-xs flex items-center justify-center">!</div>}
                {status.text}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={submitting} className="bg-amber-500 hover:bg-amber-600 text-black font-medium">
              {submitting ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </form>
      </section>
    </main>
  )
}
