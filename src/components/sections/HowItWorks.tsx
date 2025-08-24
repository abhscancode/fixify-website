import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Smartphone,
  Brain,
  UserCheck,
  Wrench,
  CheckCircle,
  ArrowRight,
  MapPin,
  Clock,
  Star,
} from 'lucide-react';

const processSteps = [
  {
    icon: <Smartphone className="h-8 w-8 text-amber-700" />,
    title: 'Book Service',
    description:
      "Schedule your appliance repair through our intuitive platform or mobile app. Describe the issue and we'll handle the rest.",
    details: ['Online booking system', 'Instant confirmation', 'Flexible scheduling'],
    stepNumber: '01',
  },
  {
    icon: <Brain className="h-8 w-8 text-amber-700" />,
    title: 'AI Analysis',
    description:
      'Our advanced AI system analyzes your appliance issue and matches you with the most qualified technician in your area.',
    details: ['Smart problem diagnosis', 'Technician matching', 'Parts preparation'],
    stepNumber: '02',
  },
  {
    icon: <UserCheck className="h-8 w-8 text-amber-700" />,
    title: 'Expert Assignment',
    description:
      'A certified technician with expertise in your specific appliance brand is assigned and dispatched to your location.',
    details: ['Verified professionals', 'Real-time tracking', 'Direct communication'],
    stepNumber: '03',
  },
  {
    icon: <Wrench className="h-8 w-8 text-amber-700" />,
    title: 'Professional Repair',
    description:
      'Our technician performs the repair using genuine parts and industry-best practices, ensuring long-lasting results.',
    details: ['Genuine parts only', 'Quality workmanship', 'On-site testing'],
    stepNumber: '04',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-amber-700" />,
    title: 'Service Complete',
    description:
      'Receive digital confirmation, warranty documentation, and maintenance tips to keep your appliance running smoothly.',
    details: ['Digital receipt', 'Warranty coverage', 'Maintenance guidance'],
    stepNumber: '05',
  },
];

const benefits = [
  {
    icon: <Clock className="h-6 w-6 text-amber-600" />,
    title: 'Same-Day Service',
    description: 'Get your appliances fixed within hours, not days.',
  },
  {
    icon: <MapPin className="h-6 w-6 text-amber-600" />,
    title: 'Nationwide Coverage',
    description: 'Available in over 15,000+ locations across India.',
  },
  {
    icon: <Star className="h-6 w-6 text-amber-600" />,
    title: 'Guaranteed Quality',
    description: '100% satisfaction guarantee with warranty protection.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-white py-24 overflow-hidden">
      {/* Subtle background elements (amber tint + faint dots) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-amber-100 rounded-full blur-2xl opacity-40" />
        <div className="absolute bottom-32 left-20 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-20" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 space-y-20">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center animate-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 border border-amber-200 shadow-sm mb-6">
            <Wrench className="w-4 h-4 text-amber-700 mr-2" />
            <span className="text-sm font-medium text-slate-800">How We Work</span>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-gray-900 mb-6">
            Simple Process,
            <span className="block text-amber-700">Exceptional Results</span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Our streamlined 5-step process ensures your appliances are repaired quickly, efficiently,
            and to the highest standards of quality.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative animate-in slide-in-from-bottom-4 duration-700 delay-200">
          {/* Connection Line */}
          <div className="absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-200 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="group relative animate-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Step Card */}
                <Card className="relative bg-white border border-gray-200 hover:border-amber-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-600 text-white text-sm font-bold flex items-center justify-center shadow-lg z-10">
                    {step.stepNumber}
                  </div>

                  <CardHeader className="text-center p-6">
                    {/* Icon Container */}
                    <div className="relative mx-auto w-16 h-16 rounded-xl bg-amber-100 group-hover:bg-amber-200 shadow-md flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105">
                      {step.icon}
                      <div className="absolute inset-0 rounded-xl bg-amber-200 blur-lg opacity-30 group-hover:opacity-40 transition-opacity duration-300" />
                    </div>

                    <CardTitle className="font-headline text-lg text-gray-900 group-hover:text-amber-700 transition-colors duration-300 mb-3">
                      {step.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-6 pb-6">
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{step.description}</p>

                    {/* Detail Points */}
                    <div className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center text-xs text-gray-500">
                          <div className="w-1 h-1 rounded-full bg-amber-400 mr-2" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>

                  {/* Hover Indicator */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-amber-600 group-hover:w-12 transition-all duration-300" />
                </Card>

                {/* Arrow Connector (Desktop) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 -right-4 z-20">
                    <ArrowRight className="w-6 h-6 text-amber-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <div className="bg-amber-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center mb-10">
              <h3 className="font-headline text-2xl font-bold text-gray-900 mb-4">
                Why Choose Fixify?
              </h3>
              <p className="text-gray-600">Experience the difference with our commitment to excellence</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="group text-center animate-in slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: `${(index + 6) * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-amber-100 group-hover:bg-amber-200 transition-colors duration-300 mb-4">
                    {benefit.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                    {benefit.title}
                  </h4>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA section removed as requested */}
      </div>
    </section>
  );
}
