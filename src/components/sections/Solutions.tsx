// src/components/sections/Solutions.tsx
'use client'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Wrench,
  Fan,
  Droplets,
  Flame,
  Microwave,
  ShowerHead,
  MapPin,
  Shield,
  Clock,
  CheckCircle2,
} from 'lucide-react';

// Service list (generic, not home-only)
const services = [
  {
    icon: <Fan className="h-8 w-8 text-white" />,
    title: 'AC Repair & Service',
    description:
      'Cooling issues, airflow problems, unusual noise — certified technicians across brands with genuine spares and safety checks.',
    features: ['Gas refill & leak check', 'Deep cleaning', 'Thermostat & PCB checks'],
  },
  {
    icon: <Wrench className="h-8 w-8 text-white" />,
    title: 'Refrigerator Repair',
    description:
      'Loss of cooling, compressor faults, leakage, door-seal fixes with on-site diagnostics and quick turnaround.',
    features: ['Single/Dual door & Side-by-side', 'Compressor & relay fix', 'Thermal sensor replacement'],
  },
  {
    icon: <ShowerHead className="h-8 w-8 text-white" />,
    title: 'Washing Machine',
    description:
      'Front-load and top-load: vibration, drum jam, drainage, and error codes — handled by vetted experts.',
    features: ['Drain pump & inlet valve', 'Belt/Drum alignment', 'Board & sensor checks'],
  },
  {
    icon: <Droplets className="h-8 w-8 text-white" />,
    title: 'RO / Water Purifier',
    description:
      'Taste issues, flow drop, filter alerts — complete RO service with authentic cartridges and post-service TDS test.',
    features: ['Membrane & filter kit', 'Pump & SMPS', 'Leak & TDS checks'],
  },
  {
    icon: <Microwave className="h-8 w-8 text-white" />,
    title: 'Microwave / Oven',
    description:
      'No heating, plate not rotating, sparking — brand-approved methods and parts replacement where required.',
    features: ['Magnetron & capacitor', 'Turntable motor', 'Door switch & fuses'],
  },
  {
    icon: <Flame className="h-8 w-8 text-white" />,
    title: 'Geyser / Water Heater',
    description:
      'Installation, servicing, repairs for storage and instant heaters with strict safety and earthing checks.',
    features: ['Thermostat & element', 'Leak fix & descaling', 'Mounting & pipes'],
  },
];

type SolutionsProps = {
  stats?: {
    servicesCompleted?: number;
    cities?: number;
    responseWindow?: string; // e.g., "Same-day", "8am–10pm"
    warranty?: string; // e.g., "30–90 days warranty"
  };
};

export function Solutions({
  stats = {
    servicesCompleted: 12745,
    cities: 38,
    responseWindow: 'Same-day service',
    warranty: '30–90 days warranty',
  },
}: SolutionsProps) {
  const format = (n?: number) =>
    (n ?? 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <section id="solutions" className="relative py-24 overflow-hidden">
      {/* THEME — matches Hero: navy gradient + subtle dot grid */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_20%_20%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(50%_50%_at_80%_0%,rgba(99,102,241,0.16),transparent_60%),linear-gradient(180deg,#1e293b_0%,#1e293b_45%,#0f172a_100%)]" />
      <div
        className="absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.25) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* LIQUID / ORGANIC BLOBS (very subtle) */}
      <div className="pointer-events-none absolute -z-10 inset-0">
        <div className="liquid-blob absolute top-24 -left-10 w-80 h-80 rounded-[40%] bg-blue-400/15 blur-3xl" />
        <div className="liquid-blob absolute bottom-20 -right-10 w-96 h-96 rounded-[40%] bg-indigo-400/15 blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur mb-6">
            <CheckCircle2 className="w-4 h-4 text-white mr-2" />
            <span className="text-sm font-medium text-white/90">Our Services</span>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white mb-4">
            Expert Appliance Service, Anywhere You Need
          </h2>

          <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            People-first technicians with transparent pricing and genuine parts — supported by smart tools for quicker scheduling and clear updates.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => (
            <Card
              key={s.title}
              className="group relative bg-white/95 backdrop-blur border border-slate-200/80 hover:border-blue-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              style={{ animationDelay: `${idx * 120}ms` }}
            >
              <CardHeader className="relative p-7">
                {/* Icon pill */}
                <div className="relative w-16 h-16 rounded-xl bg-blue-600 shadow-lg flex items-center justify-center mb-5">
                  {s.icon}
                  <div className="absolute inset-0 rounded-xl bg-blue-600 blur-xl opacity-25" />
                </div>

                <CardTitle className="font-headline text-xl text-slate-900 mb-2">
                  {s.title}
                </CardTitle>

                <CardDescription className="text-slate-600 leading-relaxed mb-4">
                  {s.description}
                </CardDescription>

                <div className="space-y-2">
                  {s.features.map((f, i) => (
                    <div key={i} className="flex items-center text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Underline hover cue */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-16 transition-all duration-300" />
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Credibility / coverage strip (dark theme friendly) */}
        <div className="mt-24">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              icon={<Shield className="w-5 h-5" />}
              label="Warranty on Service"
              value={stats.warranty ?? 'Warranty'}
            />
            <Stat
              icon={<MapPin className="w-5 h-5" />}
              label="Cities Covered"
              value={format(stats.cities)}
            />
            <Stat
              icon={<Clock className="w-5 h-5" />}
              label="Response Window"
              value={stats.responseWindow ?? 'Same-day'}
            />
            <Stat
              icon={<Wrench className="w-5 h-5" />}
              label="Jobs Completed"
              value={format(stats.servicesCompleted)}
            />
          </div>
        </div>
      </div>

      {/* Animations for blobs */}
      <style jsx>{`
        .liquid-blob {
          animation: floaty 18s ease-in-out infinite alternate;
        }
        .liquid-blob:nth-child(2) {
          animation-duration: 22s;
          animation-delay: 1.5s;
        }
        @keyframes floaty {
          0%   { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
          100% { transform: translate3d(20px, -25px, 0) rotate(8deg) scale(1.05); }
        }
      `}</style>
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: JSX.Element;
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl bg-white/10 ring-1 ring-white/15 p-6 text-center text-white">
      <div className="mx-auto mb-2 inline-flex items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/15 w-10 h-10">
        {icon}
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-white/80">{label}</div>
    </div>
  );
}

export default Solutions;
