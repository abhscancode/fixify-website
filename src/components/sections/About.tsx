import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Briefcase, TrendingUp, CheckCircle, Zap, Map, BrainCircuit, Users, Target } from 'lucide-react';
import Image from 'next/image';

const marketOpportunity = [
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: '$5B+ Field Services Market',
    description: 'Projected value of the field services industry in India.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Rapid Gig Adoption',
    description: 'OEMs and e-commerce giants are rapidly embracing the gig model.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Massive Last-Mile Demand',
    description: 'Surging need for efficient last-mile delivery and service solutions across India.',
  },
];

const revenueStreams = [
  { number: '1', title: 'Per-Task Commission', description: 'Earning a commission on every completed service task.' },
  { number: '2', title: 'Subscription Fees', description: 'Monthly or annual fees for high-volume enterprise clients.' },
  { number: '3', title: 'Value-Added Services (VAS)', description: 'Offering technician training, premium gig access, and specialized certifications.' },
  { number: '4', title: 'AMC/Warranty Support', description: 'Providing annual maintenance contract and warranty fulfillment services.' },
];

const tractionPoints = [
    '100+ Enterprise Clients: Trusted by industry leaders like Flipkart, Livpure, and Voltas.',
    '50,000+ Verified Technicians: A robust and growing network of skilled professionals.',
    '15,000+ PIN Code Reach: Unmatched geographical coverage across India.',
    '1,000+ Daily Tasks: High volume of successful service fulfillments.',
    'Strong NPS Scores: Consistently high customer satisfaction and Net Promoter Scores.',
]

const investmentPoints = [
    { icon: <BrainCircuit className="h-8 w-8 text-primary" />, title: "AI-Powered Efficiency", description: "Superior speed and accuracy in technician assignment." },
    { icon: <Map className="h-8 w-8 text-primary" />, title: "Unrivaled Rural Reach", description: "Bridging service gaps in underserved regions." },
    { icon: <Target className="h-8 w-8 text-primary" />, title: "SLA-Driven Performance", description: "Commitment to high service quality and accountability." },
    { icon: <Zap className="h-8 w-8 text-primary" />, title: "Scalable & Cost-Smart", description: "A flexible model that reduces operational overhead." },
    { icon: <Users className="h-8 w-8 text-primary" />, title: "Gig Economy Catalyst", description: "Empowering a massive workforce across India." },
    { icon: <TrendingUp className="h-8 w-8 text-primary" />, title: "Growth & Partnerships", description: "Seeking strategic partnerships and funding to accelerate expansion." },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 space-y-20">
        
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Significant Market Opportunity
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The Indian field services market is ripe for disruption, driven by massive demand and increasing digitization.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {marketOpportunity.map((item) => (
              <Card key={item.title} className="text-center">
                <CardHeader className="items-center">
                  {item.icon}
                  <CardTitle className="font-headline mt-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Diverse Revenue Streams
            </h2>
             <p className="mt-4 text-lg text-muted-foreground">
              Fixify's scalable business model ensures sustainable growth.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {revenueStreams.map((item) => (
              <Card key={item.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary font-headline text-2xl font-bold text-primary-foreground">
                    {item.number}
                  </div>
                  <CardTitle className="font-headline mt-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Proven Traction & Impact
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div className="space-y-4">
                {tractionPoints.map((point, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <p className="text-lg text-muted-foreground">{point}</p>
                    </div>
                ))}
             </div>
             <div>
                <Image 
                    src="https://placehold.co/600x400.png"
                    alt="Team working"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team meeting"
                />
             </div>
          </div>
        </div>

        <div>
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Why Invest in Fixify?</h2>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {investmentPoints.map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                        <div className="flex-shrink-0 rounded-full bg-secondary p-3">{item.icon}</div>
                        <div>
                            <h3 className="font-headline text-lg font-semibold">{item.title}</h3>
                            <p className="mt-1 text-muted-foreground">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
