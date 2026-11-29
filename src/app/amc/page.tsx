import React from 'react'
import { SHOW_PHONE } from '@/lib/site-config'
import Image from 'next/image'
import { Phone, ShieldCheck, CheckCircle2, Clock } from 'lucide-react'

const PLANS = [
  { devices: 1,  price: 4800 },
  { devices: 2,  price: 9600 },
  { devices: 3,  price: 12500 },
  { devices: 5, price: 20000 },
]

const CONTACT_NUMBER = '+91 9311322323'
const CONTACT_EMAIL = 'fixifyservices007@gmail.com'
const CONTACT_HREF = SHOW_PHONE ? `tel:${CONTACT_NUMBER.replace(/\s|\+/g, '')}` : `mailto:${CONTACT_EMAIL}`
const CONTACT_TEXT = SHOW_PHONE ? CONTACT_NUMBER : CONTACT_EMAIL

export default function AmcPage() {
  return (
    <main className="relative overflow-hidden">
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

      <section className="container mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60 mb-4">
            <ShieldCheck className="w-4 h-4 text-amber-700" />
            <span className="text-xs font-medium text-slate-800">Annual Maintenance Contracts</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            AMC Rates <span className="text-amber-600">Device-wise</span>
          </h1>
          <p className="mt-3 text-slate-700">
            Fixify Care — annual service plans for homes & businesses. Static pricing page (payments not integrated).
          </p>

          {/* quick call strip */}
          <a
            href={CONTACT_HREF}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-sm ring-1 ring-amber-300"
          >
            <Phone className="w-4 h-4" />
            {SHOW_PHONE ? 'Call Now' : 'Email Us'}: {CONTACT_TEXT}
          </a>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
          {PLANS.map((p) => (
            <article
              key={p.devices}
              className="group relative rounded-3xl overflow-hidden shadow-lg ring-1 ring-slate-200 bg-white"
            >
              {/* card header */}
              <div className="px-6 pt-6">
                <div className="flex items-center gap-2 text-slate-800">
                  <div className="p-2 rounded-lg text-black ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400">
                    <div className="relative w-4 h-4">
                      <Image
                        src="/images/logo_fixifyy.png"
                        alt="Fixify logo"
                        width={16}
                        height={16}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="text-sm font-semibold">Fixify Care</div>
                </div>
                <div className="text-xs text-slate-500 mt-0.5">ANNUAL SERVICE PLAN</div>
              </div>

              {/* gradient body like screenshot */}
              <div className="mt-4 mx-4 rounded-2xl overflow-hidden ring-1 ring-slate-200">
                <div className="relative h-48 bg-gradient-to-br from-emerald-200 via-green-300 to-sky-500 text-white flex flex-col items-center justify-center">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_80%,white,transparent_35%)]" />
                  <div className="relative z-10 text-7xl font-bold tracking-tight">{p.devices}</div>
                </div>
              </div>

              {/* price + action */}
              <div className="px-6 pb-6 pt-4">
                <div className="text-center">
                  <div className="text-xs uppercase tracking-wide text-slate-500">Price</div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-1">
                    Rs. {Intl.NumberFormat('en-IN').format(p.price)}
                  </div>
                  <div className="text-xs text-slate-500">Inclusive of taxes</div>

                  <a
                    href={CONTACT_HREF}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-white text-slate-900 px-4 py-3 font-semibold ring-1 ring-slate-200 shadow-sm hover:bg-slate-50"
                  >
                    {SHOW_PHONE ? 'Call to Buy' : 'Email to Buy'}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* What's included */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-1 lg:col-span-2 rounded-3xl bg-white ring-1 ring-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">What's included</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              {[
                '2 preventive maintenance visits per year',
                'Unlimited breakdown visits during plan period',
                'Multi-brand support for AC, Refrigerator, Washer, RO, Microwave & more',
                'Priority scheduling & dedicated support line',
                '30-day workmanship guarantee on every job',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm text-slate-600">
              <span className="font-semibold">Note:</span> Parts/spares are billed separately at actuals. This is a static
              information page — online payments are not enabled.
            </p>
          </div>

          {/* How it works */}
          <div className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 md:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">How it works</h3>
            <ol className="mt-4 space-y-3 text-slate-700 list-decimal list-inside">
              <li>Choose a plan based on number of devices.</li>
              <li>Tap <span className="font-semibold">{SHOW_PHONE ? 'Call to Buy' : 'Email to Buy'}</span> — our team confirms details.</li>
              <li>First preventive visit scheduled at your convenience.</li>
            </ol>

            <div className="mt-6 rounded-xl bg-amber-50 ring-1 ring-amber-200 p-4">
              <div className="flex items-center gap-2 text-amber-800">
                <Clock className="w-4 h-4" />
                <p className="text-sm">
                  For urgent help, {SHOW_PHONE ? 'call' : 'email'} <a className="font-semibold underline" href={CONTACT_HREF}>{CONTACT_TEXT}</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href={CONTACT_HREF}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-sm ring-1 ring-amber-300"
          >
            <Phone className="w-4 h-4" />
            Have questions? {SHOW_PHONE ? 'Call' : 'Email'} {CONTACT_TEXT}
          </a>
        </div>
      </section>
    </main>
  )
}