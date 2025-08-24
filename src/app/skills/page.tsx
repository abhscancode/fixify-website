import React from 'react'
import {
  GraduationCap,
  Users,
  Wrench,
  ShieldCheck,
  Target,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Clock,
  Handshake,
  Building2,
  ArrowRight,
} from 'lucide-react'

const CONTACT_NUMBER = '+91 9311322323'
const CONTACT_EMAIL = 'fixifyservices007@gmail.com'

const TRACKS = [
  {
    icon: Wrench,
    title: 'Electrician',
    desc: 'Residential wiring, fault finding, safety standards, MCB/DB work, earthing and metering.',
  },
  {
    icon: Wrench,
    title: 'AC & Washing Machine',
    desc: 'Installation, diagnostics, gas charging basics, PCB troubleshooting, periodic servicing.',
  },
  {
    icon: Sparkles,
    title: 'Beautician & Hair',
    desc: 'Salon basics, hygiene, client service, tools handling, salon operations for micro-entrepreneurs.',
  },
  {
    icon: Lightbulb,
    title: 'Smartphone Repair',
    desc: 'Board level basics, display/battery swaps, water-damage protocol, QC & ESD care.',
  },
  {
    icon: ShieldCheck,
    title: 'CCTV Technician',
    desc: 'Camera selection, DVR/NVR setup, crimping, networking, onsite maintenance & audits.',
  },
]

const OBJECTIVES = [
  {
    icon: Target,
    title: 'Empower Marginalized Youth',
    desc: 'Focused on unemployed youth from socially & economically weaker sections to build dignified livelihoods.',
  },
  {
    icon: Handshake,
    title: 'Bridge to Employment',
    desc: 'Training → internships → job placement with Fixify partners, or guided self-employment.',
  },
  {
    icon: Building2,
    title: 'Industry-Led Curriculum',
    desc: 'Driven by real service calls, genuine parts, tools, SOPs and safety practices used by Fixify.',
  },
]

export default function SkillsPage() {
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

      {/* Hero */}
      <section className="container mx-auto px-4 pt-12 pb-10 md:pt-16 md:pb-14">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60">
            <GraduationCap className="w-4 h-4 text-amber-700" />
            <span className="text-xs font-medium text-slate-800">
              Fixify Foundation • Skill Development
            </span>
          </div>

          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Vocational Skills for <span className="text-amber-600">Jobs & Entrepreneurship</span>
          </h1>
          <p className="mt-4 text-slate-700">
            Fixify is a skill development initiative by <span className="font-semibold">Fixify Foundation</span> to
            empower disadvantaged youth with hands-on training and direct pathways to employment or
            self-employment.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${CONTACT_NUMBER.replace(/\s|\+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-sm ring-1 ring-amber-300"
            >
              <Phone className="w-4 h-4" />
              Call {CONTACT_NUMBER}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBJECTIVES.map((o) => (
            <div
              key={o.title}
              className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="inline-flex items-center justify-center rounded-xl p-2 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black">
                <o.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{o.title}</h3>
              <p className="mt-1.5 text-slate-700">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Areas of Training</h2>
          <p className="mt-2 text-slate-700">
            Hands-on, tool-first, safety-driven courses taught by experienced instructors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRACKS.map((t) => (
            <article
              key={t.title}
              className="group rounded-3xl bg-white ring-1 ring-slate-200 p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl p-2 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black">
                  <t.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{t.title}</h3>
              </div>
              <p className="mt-2 text-slate-700">{t.desc}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Certification on completion
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Program model */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-900">Program Model</h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: 'Selection',
                desc: 'Focused outreach and screening for candidates who need it most.',
              },
              {
                icon: Calendar,
                title: 'Training',
                desc: '4–8 weeks, 70% practicals, safety, soft-skills, customer etiquette.',
              },
              {
                icon: Clock,
                title: 'Apprenticeship',
                desc: 'On-ground shadowing with Fixify tech teams on real jobs.',
              },
              {
                icon: Handshake,
                title: 'Placement / Self-Employment',
                desc: 'Jobs with partner workshops or help to start micro-enterprise.',
              },
            ].map((s) => (
              <div key={s.title} className="rounded-2xl ring-1 ring-slate-200 p-5">
                <div className="rounded-lg p-2 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black inline-flex">
                  <s.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-slate-700">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Table */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-extrabold text-slate-900">Summary</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <tbody className="[&_tr+tr]:border-t [&_tr+tr]:border-slate-200">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-900">Target Group</td>
                  <td className="py-3 text-slate-700">
                    Socially & economically weaker youth, especially unemployed
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-900">Training Goal</td>
                  <td className="py-3 text-slate-700">
                    Reskilling/upskilling for job readiness or entrepreneurship
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-900">Skill Areas</td>
                  <td className="py-3 text-slate-700">
                    Electrician, appliance repair, beautician, smartphone repair, CCTV work
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-900">Pathways Post-Training</td>
                  <td className="py-3 text-slate-700">Formal employment or self-employment</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Fixify */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Why Fixify Foundation</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            'Real tools & parts, not just theory',
            'Multi-brand exposure and SOP-driven work',
            'Soft-skills, paperwork & invoicing basics',
            'Entrepreneurship clinic for self-starters',
            'Mentorship & alumni support network',
            'Equal opportunity & safe learning spaces',
          ].map((item) => (
            <div key={item} className="rounded-2xl bg-white ring-1 ring-slate-200 p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                <span className="text-slate-800">{item}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-16">
        <div className="text-center rounded-3xl bg-white ring-1 ring-slate-200 p-8 md:p-10 shadow-sm">
          <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">
            Ready to enroll or partner with us?
          </h3>
          <p className="mt-2 text-slate-700">
            Admissions are open on a rolling basis. Training is free for eligible candidates.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${CONTACT_NUMBER.replace(/\s|\+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-sm ring-1 ring-amber-300"
            >
              <Phone className="w-4 h-4" />
              Call {CONTACT_NUMBER}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-white hover:bg-slate-50 text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200"
            >
              <Mail className="w-4 h-4" />
              Write to Us
            </a>
            <a
              href="/amc-partner"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-white hover:bg-slate-50 text-slate-900 font-semibold shadow-sm ring-1 ring-slate-200"
            >
              <Handshake className="w-4 h-4" />
              Become a Training Partner
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
