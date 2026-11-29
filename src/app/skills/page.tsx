import React from 'react'
import { SHOW_PHONE } from '@/lib/site-config'
import Image from 'next/image'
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
  Clock,
  Handshake,
  Building2,
  ArrowRight,
  Award,
  TrendingUp,
  Heart,
} from 'lucide-react'

const CONTACT_NUMBER = '+91 9311322323'
const CONTACT_EMAIL = 'fixifyservices007@gmail.com'

const TRACKS = [
  {
    icon: Wrench,
    title: 'Electrician',
    desc: 'Residential wiring, fault finding, safety standards, MCB/DB work, earthing and metering.',
    duration: '6-8 weeks',
    placement: '85%'
  },
  {
    icon: Wrench,
    title: 'AC & Washing Machine',
    desc: 'Installation, diagnostics, gas charging basics, PCB troubleshooting, periodic servicing.',
    duration: '4-6 weeks',
    placement: '92%'
  },
  {
    icon: Sparkles,
    title: 'Beautician & Hair',
    desc: 'Salon basics, hygiene, client service, tools handling, salon operations for micro-entrepreneurs.',
    duration: '4-5 weeks',
    placement: '78%'
  },
  {
    icon: Lightbulb,
    title: 'Smartphone Repair',
    desc: 'Board level basics, display/battery swaps, water-damage protocol, QC & ESD care.',
    duration: '5-7 weeks',
    placement: '88%'
  },
  {
    icon: ShieldCheck,
    title: 'CCTV Technician',
    desc: 'Camera selection, DVR/NVR setup, crimping, networking, onsite maintenance & audits.',
    duration: '4-6 weeks',
    placement: '90%'
  },
]

const OBJECTIVES = [
  {
    icon: Target,
    title: 'Empower Marginalized Youth',
    desc: 'Focused on unemployed youth from socially & economically weaker sections to build dignified livelihoods.',
    highlight: '500+ lives transformed'
  },
  {
    icon: Handshake,
    title: 'Bridge to Employment',
    desc: 'Training → internships → job placement with Fixify partners, or guided self-employment.',
    highlight: '200+ partner companies'
  },
  {
    icon: Building2,
    title: 'Industry-Led Curriculum',
    desc: 'Driven by real service calls, genuine parts, tools, SOPs and safety practices used by Fixify.',
    highlight: '100% practical training'
  },
]

const STATS = [
  { number: '1200+', label: 'Students Trained', icon: Users },
  { number: '85%', label: 'Placement Rate', icon: TrendingUp },
  { number: '15+', label: 'Skill Programs', icon: Award },
  { number: '3+', label: 'Years Experience', icon: Heart },
]

export default function SkillsPage() {
  return (
    <main className="relative overflow-hidden">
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

      {/* Hero Section with Side-by-Side Layout */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60">
              <GraduationCap className="w-4 h-4 text-amber-700" />
              <span className="text-xs font-medium text-slate-800">
                Fixify Foundation • Skill Development
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              Vocational Skills for{' '}
              <span className="text-amber-600 block lg:inline">Jobs & Entrepreneurship</span>
            </h1>

            <p className="text-lg text-slate-700 leading-relaxed">
              Fixify is a skill development initiative by{' '}
              <span className="font-semibold text-slate-900">Fixify Foundation</span> to empower 
              disadvantaged youth with hands-on training and direct pathways to employment or self-employment.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {SHOW_PHONE && (
              <a
                href={`tel:${CONTACT_NUMBER.replace(/\s|\+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold shadow-lg ring-1 ring-amber-300 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                Call {CONTACT_NUMBER}
              </a>
              )}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-white hover:bg-slate-50 text-slate-900 font-semibold shadow-lg ring-1 ring-slate-200 transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-4 h-4" />
                Email Us
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-200">
              <Image
                src="/images/skillfixify.png"
                alt="Skill Development at Fixify Foundation"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg ring-1 ring-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                {/* <span className="text-sm font-semibold text-slate-900">Free Training</span> */}
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-amber-500 text-black rounded-xl p-4 shadow-lg">
              <div className="text-center">
                {/* <div className="text-xl font-bold">85%</div> */}
                {/* <div className="text-xs">Job Placement</div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200 hover:shadow-md transition-shadow duration-300"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-amber-600" />
              <div className="text-2xl lg:text-3xl font-bold text-slate-900">{stat.number}</div>
              <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Objectives Section */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Our Mission</h2>
          <p className="mt-2 text-slate-700 max-w-2xl mx-auto">
            Transforming lives through skill development and creating sustainable livelihood opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBJECTIVES.map((o) => (
            <div
              key={o.title}
              className="group rounded-3xl bg-white ring-1 ring-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center justify-center rounded-xl p-3 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black">
                  <o.icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                  {o.highlight}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{o.title}</h3>
              <p className="text-slate-700 leading-relaxed">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Training Areas Section */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Areas of Training</h2>
          <p className="mt-2 text-slate-700 max-w-2xl mx-auto">
            Hands-on, industry-relevant courses with guaranteed placement assistance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRACKS.map((t) => (
            <article
              key={t.title}
              className="group rounded-3xl bg-white ring-1 ring-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl p-3 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black">
                  <t.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{t.title}</h3>
                  <div className="text-sm text-slate-500">{t.duration}</div>
                </div>
              </div>
              
              <p className="text-slate-700 mb-4 leading-relaxed">{t.desc}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-sm text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  Certification included
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900">{t.placement}</div>
                  <div className="text-xs text-slate-500">Placement Rate</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Program Model - Improved Layout */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white ring-1 ring-slate-200 p-8 md:p-10 shadow-sm">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Our Training Process</h2>
            <p className="mt-2 text-slate-700">From selection to placement - your journey to success</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: 'Selection',
                desc: 'Focused outreach and screening for candidates who need it most.',
                step: '01'
              },
              {
                icon: Calendar,
                title: 'Training',
                desc: '4–8 weeks, 70% practicals, safety, soft-skills, customer etiquette.',
                step: '02'
              },
              {
                icon: Clock,
                title: 'Apprenticeship',
                desc: 'On-ground shadowing with Fixify tech teams on real jobs.',
                step: '03'
              },
              {
                icon: Handshake,
                title: 'Placement',
                desc: 'Jobs with partner workshops or help to start micro-enterprise.',
                step: '04'
              },
            ].map((s, index) => (
              <div key={s.title} className="relative">
                <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-6 h-full shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="rounded-lg p-3 ring-1 ring-amber-300 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 text-black">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div className="text-2xl font-bold text-amber-600/30">{s.step}</div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{s.desc}</p>
                </div>
                
                {/* Arrow for desktop */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-amber-400">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Compact Grid */}
      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Why Choose Fixify Foundation</h2>
          <p className="mt-2 text-slate-700">What makes our training program different</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            'Real tools & parts, not just theory',
            'Multi-brand exposure and SOP-driven work',
            'Soft-skills, paperwork & invoicing basics',
            'Entrepreneurship clinic for self-starters',
            'Mentorship & alumni support network',
            'Equal opportunity & safe learning spaces',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm ring-1 ring-slate-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span className="text-slate-800 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 p-8 md:p-12 text-center shadow-2xl">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-extrabold text-black mb-4">
              Ready to Transform Your Future?
            </h3>
            <p className="text-black/80 mb-8 max-w-2xl mx-auto text-lg">
              Join thousands of successful graduates. Admissions are open on a rolling basis. 
              Training is completely free for eligible candidates.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {SHOW_PHONE && (
              <a
                href={`tel:${CONTACT_NUMBER.replace(/\s|\+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 bg-black text-white font-bold shadow-lg hover:bg-gray-900 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Now: {CONTACT_NUMBER}
              </a>
              )}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 bg-white text-slate-900 font-bold shadow-lg hover:bg-slate-50 transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}