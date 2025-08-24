// src/components/sections/About.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  TrendingUp,
  CheckCircle,
  Users,
  Target,
  Building2,
  Award,
  MapPin,
  Zap,
  Shield,
  Clock,
  Brain,
  DollarSign,
  CheckCircle2,
} from 'lucide-react';

const marketStats = [
  {
    icon: <DollarSign className="h-8 w-8 text-white" />,
    title: '$5B+ Market Opportunity',
    description:
      'The Indian field services market represents a massive growth opportunity with increasing digitization.',
    stat: '$5B+',
    label: 'Market Size',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-white" />,
    title: 'Rapid Industry Growth',
    description:
      'Field services sector experiencing unprecedented growth driven by e-commerce and digital transformation.',
    stat: '35%',
    label: 'Annual Growth',
  },
  {
    icon: <Users className="h-8 w-8 text-white" />,
    title: 'Gig Economy Expansion',
    description:
      'Major OEMs and enterprises rapidly adopting flexible gig workforce models for efficiency.',
    stat: '2M+',
    label: 'Gig Workers',
  },
];

const companyMetrics = [
  {
    number: '100+',
    label: 'Cities Covered',
    description: 'Extensive service coverage across major urban and rural areas',
  },
  {
    number: '50K+',
    label: 'Jobs Completed',
    description: 'Proven expertise with a high volume of successful service requests',
  },
  {
    number: '50+',
    label: 'Enterprise Clients',
    description: 'Trusted by large enterprises and Extended Warranty providers',
  },
 { number: '1K+', label: 'Daily Tasks', description: 'High-volume service fulfillment with consistent quality' },
];

const competitiveAdvantages = [
  {
    icon: <Brain className="h-6 w-6 text-amber-700" />,
    title: 'AI-Powered Efficiency',
    description:
      'Advanced algorithms ensure optimal technician matching and resource allocation for superior service delivery.',
  },
  {
    icon: <MapPin className="h-6 w-6 text-amber-700" />,
    title: 'Unmatched Coverage',
    description:
      'Comprehensive reach across urban and rural India, bridging critical service gaps in underserved regions.',
  },
  {
    icon: <Shield className="h-6 w-6 text-amber-700" />,
    title: 'Quality Assurance',
    description: 'Rigorous SLA tracking and performance monitoring ensure consistent, high-quality service delivery.',
  },
  {
    icon: <Clock className="h-6 w-6 text-amber-700" />,
    title: 'Scalable Operations',
    description: 'Flexible cost model reduces operational overhead while maintaining service excellence at scale.',
  },
  {
    icon: <Target className="h-6 w-6 text-amber-700" />,
    title: 'Strategic Partnerships',
    description: 'Strong relationships with major brands and enterprises driving sustainable growth and expansion.',
  },
  {
    icon: <Award className="h-6 w-6 text-amber-700" />,
    title: 'Industry Recognition',
    description:
      'Proven track record with high NPS scores and industry recognition for innovation and service quality.',
  },
];

const revenueStreams = [
  {
    title: 'Service Commissions',
    description: 'Revenue from every completed service task across our platform.',
    percentage: '40%',
    icon: <Zap className="h-5 w-5 text-amber-700" />,
  },
  {
    title: 'Enterprise Subscriptions',
    description: 'Monthly and annual subscription fees from high-volume clients.',
    percentage: '30%',
    icon: <Building2 className="h-5 w-5 text-amber-700" />,
  },
  {
    title: 'Value-Added Services',
    description: 'Training programs, certifications, and premium service tiers.',
    percentage: '20%',
    icon: <Award className="h-5 w-5 text-amber-700" />,
  },
  {
    title: 'Warranty & AMC',
    description: 'Annual maintenance contracts and warranty fulfillment services.',
    percentage: '10%',
    icon: <Shield className="h-5 w-5 text-amber-700" />,
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background base + warm radial washes to match Hero */}
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(65%_65%_at_85%_25%,rgba(255,235,150,0.35),transparent_60%),radial-gradient(50%_50%_at_15%_85%,rgba(255,245,200,0.5),transparent_50%)]" />
      {/* Subtle dotted texture like Hero */}
      <div
        className="pointer-events-none absolute -z-10 inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(0,0,0,0.08) 1px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px, 34px 34px',
        }}
      />
      {/* Soft glow */}
      <div
        className="pointer-events-none absolute -z-10 left-[-10%] bottom-[10%] h-[60vmin] w-[60vmin] rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255,230,140,0.5), rgba(255,230,140,0.12), transparent)',
          filter: 'blur(6px)',
        }}
      />

      <div className="container relative mx-auto max-w-7xl px-4 space-y-24">
        {/* Market Opportunity Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60 shadow-sm mb-6">
              <TrendingUp className="w-4 h-4 text-amber-700 mr-2" />
              <span className="text-sm font-medium text-slate-800">Market Opportunity</span>
            </div>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-slate-900 mb-6">
              Massive Market
              <span className="block text-amber-700">Ready for Disruption</span>
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              The Indian field services market presents unprecedented opportunities driven by digital
              transformation and changing consumer expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {marketStats.map((item, index) => (
              <Card
                key={item.title}
                className="group relative bg-white rounded-2xl ring-1 ring-slate-200 hover:ring-amber-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="relative text-center p-8">
                  <div className="relative mx-auto w-16 h-16 rounded-xl bg-amber-500 group-hover:bg-amber-600 shadow-sm flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105 ring-1 ring-amber-300/70">
                    {item.icon}
                  </div>

                  <div className="mb-4">
                    <div className="text-3xl font-bold text-amber-700 mb-1">{item.stat}</div>
                    <div className="text-sm text-slate-600">{item.label}</div>
                  </div>

                  <CardTitle className="font-headline text-xl text-slate-900 group-hover:text-amber-700 transition-colors duration-300 mb-4">
                    {item.title}
                  </CardTitle>

                  <p className="text-slate-700 leading-relaxed">{item.description}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Metrics Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] ring-1 ring-slate-200 p-8 lg:p-12">
            <div className="text-center mb-12">
              <h3 className="font-headline text-2xl font-extrabold text-slate-900 mb-4">
                Proven Track Record
              </h3>
              <p className="text-slate-700 max-w-2xl mx-auto">
                Our growth metrics demonstrate strong market validation and sustainable business momentum
                across India.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="group text-center animate-in slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <div className="text-3xl font-extrabold text-amber-700 mb-2 group-hover:scale-105 transition-transform duration-300">
                    {metric.number}
                  </div>
                  <div className="font-semibold text-slate-900 mb-2">{metric.label}</div>
                  <div className="text-sm text-slate-700 leading-relaxed">{metric.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Snapshot (replaces image block) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-in slide-in-from-bottom-4 duration-700 delay-300">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60 shadow-sm mb-6">
              <CheckCircle className="w-4 h-4 text-amber-700 mr-2" />
              <span className="text-sm font-medium text-slate-800">Our Impact</span>
            </div>

            <h3 className="font-headline text-3xl font-extrabold text-slate-900 mb-6">
              Transforming India&apos;s
              <span className="block text-amber-700">Service Landscape</span>
            </h3>

            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              From small residential repairs to large-scale commercial operations, Fixify has revolutionized
              how field services are delivered across India. Our technology-driven approach ensures
              consistent quality and customer satisfaction.
            </p>

            <div className="space-y-4">
              <Bullet>Trusted by 100+ enterprise clients including Fortune 500 companies</Bullet>
              <Bullet>Network of 50,000+ verified and trained technicians</Bullet>
              <Bullet>Coverage across 15,000+ PIN codes nationwide</Bullet>
            </div>
          </div>

          {/* KPI Panel instead of image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl blur-xl opacity-30 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400" />
            <div className="relative rounded-2xl bg-white ring-1 ring-slate-200 p-6 lg:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <div className="mb-6">
                <h4 className="text-xl font-extrabold text-slate-900">Operational Excellence Snapshot</h4>
                <p className="text-sm text-slate-700">Live KPIs from aggregated service operations</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Kpi
                  icon={<Shield className="w-4 h-4" />}
                  label="SLA Compliance"
                  value="98%"
                  hint="On-time arrivals"
                />
                <Kpi
                  icon={<Zap className="w-4 h-4" />}
                  label="First-Visit Fix"
                  value="92%"
                  hint="Resolved in 1 trip"
                />
                <Kpi
                  icon={<Clock className="w-4 h-4" />}
                  label="Avg. Response"
                  value="45 min"
                  hint="Metro cities"
                />
                <Kpi
                  icon={<MapPin className="w-4 h-4" />}
                  label="Serviceable PINs"
                  value="15K+"
                  hint="Urban + rural"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'ISO-aligned SOPs & QA audits',
                  'Background-verified technicians',
                  'Real-time job tracking & proof-of-work',
                  'Parts authenticity & warranty flow',
                ].map((line) => (
                  <div key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5" />
                    <span className="text-sm text-slate-800">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-400">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100/80 ring-1 ring-amber-300/60 shadow-sm mb-6">
              <Target className="w-4 h-4 text-amber-700 mr-2" />
              <span className="text-sm font-medium text-slate-800">Competitive Edge</span>
            </div>
            <h3 className="font-headline text-3l font-extrabold text-slate-900 mb-6">
              Why We&apos;re Leading
              <span className="block text-amber-700">the Market</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {competitiveAdvantages.map((advantage, index) => (
              <Card
                key={index}
                className="group bg-white rounded-2xl ring-1 ring-slate-200 hover:ring-amber-300 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-amber-50 ring-1 ring-amber-200 group-hover:bg-amber-100 flex items-center justify-center transition-colors duration-300">
                    {advantage.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                      {advantage.title}
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{advantage.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Revenue Model */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <div className="rounded-2xl p-8 lg:p-12 text-slate-900 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 ring-1 ring-amber-300 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <div className="text-center mb-12">
              <h3 className="font-headline text-2xl font-extrabold mb-4">Diversified Revenue Streams</h3>
              <p className="text-black/70 max-w-2xl mx-auto">
                Our multi-faceted business model ensures sustainable growth and profitability across market
                cycles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {revenueStreams.map((stream, index) => (
                <div
                  key={index}
                  className="group bg-white/70 backdrop-blur-sm rounded-xl p-6 hover:bg-white/85 transition-all duration-300 ring-1 ring-amber-200"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {stream.icon}
                    <span className="text-2xl font-extrabold text-slate-900">{stream.percentage}</span>
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">{stream.title}</h4>
                  <p className="text-sm text-slate-800/80 leading-relaxed">{stream.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-amber-700" />
      <span className="text-slate-800">{children}</span>
    </div>
  );
}

function Kpi({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl p-4 ring-1 ring-slate-200 bg-white">
      <div className="flex items-center gap-2 text-black ring-1 ring-amber-200 bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 w-8 h-8 rounded-md justify-center">
        {icon}
      </div>
      <div className="mt-3 text-sm text-slate-600">{label}</div>
      <div className="text-2xl font-extrabold text-slate-900">{value}</div>
      {hint && <div className="text-xs text-slate-500 mt-0.5">{hint}</div>}
    </div>
  );
}

export default About;
