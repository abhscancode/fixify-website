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
  Camera,
  Wifi,
  ScrollText,
} from 'lucide-react';

// Service list
const services = [
  {
    icon: <Fan className="h-8 w-8 text-amber-600" />,
    title: 'AC Repair & Service',
    description:
      'Cooling issues, airflow problems, unusual noise — certified technicians across brands with genuine spares and safety checks.',
    features: ['Gas refill & leak check', 'Deep cleaning', 'Thermostat & PCB checks'],
  },
  {
    icon: <Wrench className="h-8 w-8 text-amber-600" />,
    title: 'Refrigerator Repair',
    description:
      'Loss of cooling, compressor faults, leakage, door-seal fixes with on-site diagnostics and quick turnaround.',
    features: ['Single/Dual door & Side-by-side', 'Compressor & relay fix', 'Thermal sensor replacement'],
  },
  {
    icon: <ShowerHead className="h-8 w-8 text-amber-600" />,
    title: 'Washing Machine',
    description:
      'Front-load and top-load: vibration, drum jam, drainage, and error codes — handled by vetted experts.',
    features: ['Drain pump & inlet valve', 'Belt/Drum alignment', 'Board & sensor checks'],
  },
  {
    icon: <Droplets className="h-8 w-8 text-amber-600" />,
    title: 'RO / Water Purifier',
    description:
      'Taste issues, flow drop, filter alerts — complete RO service with authentic cartridges and post-service TDS test.',
    features: ['Membrane & filter kit', 'Pump & SMPS', 'Leak & TDS checks'],
  },
  {
    icon: <Microwave className="h-8 w-8 text-amber-600" />,
    title: 'Microwave / Oven',
    description:
      'No heating, plate not rotating, sparking — brand-approved methods and parts replacement where required.',
    features: ['Magnetron & capacitor', 'Turntable motor', 'Door switch & fuses'],
  },
  {
    icon: <Flame className="h-8 w-8 text-amber-600" />,
    title: 'Geyser / Water Heater',
    description:
      'Installation, servicing, repairs for storage and instant heaters with strict safety and earthing checks.',
    features: ['Thermostat & element', 'Leak fix & descaling', 'Mounting & pipes'],
  },
  {
    icon: <Camera className="h-8 w-8 text-amber-600" />,
    title: 'CCTV Services',
    description:
      'Installation, repair, and maintenance of CCTV systems for homes and businesses, ensuring enhanced security.',
    features: ['Camera installation', 'DVR/NVR setup', 'Troubleshooting & repair'],
  },
  {
    icon: <Wifi className="h-8 w-8 text-amber-600" />,
    title: 'Networking Services',
    description:
      'Setting up and maintaining wired and wireless networks for seamless connectivity and data transfer.',
    features: ['Router/modem setup', 'Network cabling', 'Wi-Fi optimization'],
  },
  {
    icon: <ScrollText className="h-8 w-8 text-amber-600" />,
    title: 'BGV & Compliances',
    description:
      'Background verification and compliance services to ensure trust and adherence to regulations.',
    features: ['Background checks', 'Document verification', 'Compliance audits'],
  },


];

type SolutionsProps = {
  stats?: {
    servicesCompleted?: number | string;
    cities?: number;
    responseWindow?: string;
    warranty?: string;
  };
};


export function Solutions({
  stats = {
    servicesCompleted: '50k+',
    cities: 100,
    responseWindow: 'Same-day service',
    warranty: '30–90 days warranty',
  },
}: SolutionsProps) {
  const format = (n?: number | string) => {
    if (typeof n === 'string' && n.endsWith('k+')) {
      const num = parseFloat(n) * 1000;
 return num.toLocaleString('en-IN', { maximumFractionDigits: 0 }) + '+';
    }
    if (typeof n === 'number') {
 return n.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    }
    return String(n ?? '');
  };

  return (
    <section id="solutions" className="relative py-24 overflow-hidden">
      {/* Light white + amber tint background */}
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_20%_20%,rgba(255,235,150,0.25),transparent_60%),radial-gradient(50%_50%_at_80%_0%,rgba(255,245,200,0.3),transparent_60%)]" />
      <div
        className="absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -z-10 inset-0">
        <div className="absolute top-24 -left-10 w-80 h-80 rounded-[40%] bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-20 -right-10 w-96 h-96 rounded-[40%] bg-amber-300/30 blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 ring-1 ring-amber-200 mb-6">
            <CheckCircle2 className="w-4 h-4 text-amber-700 mr-2" />
            <span className="text-sm font-medium text-slate-800">Our Services</span>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-slate-900 mb-4">
            Expert Appliance Service, Anywhere You Need
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            People-first technicians with transparent pricing and genuine parts — supported by smart tools for quicker scheduling and clear updates.
          </p>
          <p className="text-lg text-amber-600 font-semibold mt-4">* Same Day Services Available</p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => (
            <Card
              key={s.title}
              className="group relative bg-white backdrop-blur border border-slate-200 hover:border-amber-300 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              style={{ animationDelay: `${idx * 120}ms` }}
            >
              <CardHeader className="relative p-7">
                {/* Icon pill */}
                <div className="relative w-16 h-16 rounded-xl bg-amber-100 shadow-sm flex items-center justify-center mb-5">
                  {s.icon}
                  <div className="absolute inset-0 rounded-xl bg-amber-200 blur-xl opacity-30" />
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
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-2" />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Underline hover cue */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-amber-500 group-hover:w-16 transition-all duration-300" />
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-24">
           {/* "Diversified Revenue Streams" text is not explicitly present, so I'll add a placeholder comment here */}
           {/* Diversified Revenue Streams */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <Stat
              icon={<MapPin className="w-5 h-5 text-amber-600" />}
              label="Cities Covered"
              value={format(stats.cities)}
            />
            <Stat
              icon={<Clock className="w-5 h-5 text-amber-600" />}
              label="Response Window"
              value={stats.responseWindow ?? 'Same-day'}
            />
            <Stat
              icon={<Shield className="w-5 h-5 text-amber-600" />}
              label="Warranty on Service"
              value={stats.warranty ?? 'Warranty'}
            />
            <Stat
              icon={<Wrench className="w-5 h-5 text-amber-600" />}
              label="Jobs Completed"
              value={format(stats.servicesCompleted)}
            />
          </div>
        </div>
      </div>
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
}) { // Added string to the type of value
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-6 text-center text-slate-900 shadow-sm">
      <div className="mx-auto mb-2 inline-flex items-center justify-center rounded-lg bg-amber-100 text-amber-700 ring-1 ring-amber-200 w-10 h-10">
        {icon}
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}

export default Solutions;
