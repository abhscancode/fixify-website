import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Map, Users, LineChart, Cpu, Smile, CheckCircle, Search, Settings, Gift } from 'lucide-react';

const challenges = [
  {
    title: 'Limited Reach',
    description: 'Significant service gaps in India\'s Tier 2, 3, and 4 cities, leaving customers underserved.',
  },
  {
    title: 'Operational Inefficiencies',
    description: 'Seasonal spikes and a shortage of skilled technicians lead to missed opportunities.',
  },
  {
    title: 'High Fixed Costs',
    description: 'Traditional field operations models incur high fixed costs, impacting profitability.',
  },
  {
    title: 'Poor Accountability',
    description: 'Legacy systems lack robust SLA tracking, leading to inconsistent service quality.',
  },
];

const solutions = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'On-Demand Talent Pool',
    description: 'Access to a vast network of skilled gig technicians on demand.',
  },
  {
    icon: <LineChart className="h-8 w-8 text-primary" />,
    title: 'Real-time Tracking',
    description: 'Monitor job status and SLA adherence with live updates and analytics.',
  },
  {
    icon: <Map className="h-8 w-8 text-primary" />,
    title: 'Extensive Coverage',
    description: 'Reaching over 15,000 PIN codes across India for unparalleled last-mile service.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Flexible Cost Model',
    description: 'Pay-per-task operations significantly reduce fixed field service costs.',
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Matching',
    description: 'Intelligent auto-assignment ensures the right technician for every job.',
  },
  {
    icon: <Smile className="h-8 w-8 text-primary" />,
    title: 'Enhanced Customer Experience',
    description: 'Faster response times and consistent service quality lead to higher satisfaction.',
  },
];

const workflowSteps = [
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'Request Service',
    description: 'Clients submit service requests via the Fixify platform.',
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: 'AI Assignment',
    description: 'AI algorithm matches the best-suited technician.',
  },
  {
    icon: <Settings className="h-8 w-8 text-primary" />,
    title: 'Task Completion',
    description: 'Technician completes the job, and the task is closed.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Client Feedback',
    description: 'Clients provide feedback, ensuring quality control.',
  },
  {
    icon: <Gift className="h-8 w-8 text-primary" />,
    title: 'Weekly Payout',
    description: 'Technicians receive timely weekly payouts for their work.',
  },
];


export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 space-y-20">
        
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              The Challenge in Field Services
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {challenges.map((item) => (
              <Card key={item.title} className="text-center">
                <CardHeader>
                  <CardTitle className="font-headline">{item.title}</CardTitle>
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
              Fixify's Innovative Solution
            </h2>
             <p className="mt-4 text-lg text-muted-foreground">
              Fixify leverages technology and a vast network to address critical challenges in field services.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full bg-background p-3">{item.icon}</div>
                <div>
                  <h3 className="font-headline text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Seamless Workflow
            </h2>
             <p className="mt-4 text-lg text-muted-foreground">
              Fixify simplifies field service management into five easy steps.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-5">
            {workflowSteps.map((step, index) => (
               <div key={index} className="relative flex flex-col items-center text-center">
                <div className="rounded-full bg-background p-4 border-2 border-primary">{step.icon}</div>
                <h3 className="mt-4 font-headline text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                {index < workflowSteps.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 bg-border -z-10 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
