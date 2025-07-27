import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, Wrench, CalendarClock, Zap } from 'lucide-react';

const solutions = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Diagnostics',
    description: 'Our AI analyzes issues with pinpoint accuracy, ensuring our technicians arrive with the right tools and parts.',
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: 'Predictive Maintenance',
    description: 'We forecast potential failures before they happen, saving you time and money on costly emergency repairs.',
  },
  {
    icon: <CalendarClock className="h-10 w-10 text-primary" />,
    title: 'Automated Scheduling',
    description: 'Intelligent dispatching matches the best technician for your specific appliance and schedules the visit seamlessly.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Real-Time Service Updates',
    description: 'Track your service request from start to finish with live updates and direct communication with your technician.',
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            A New Standard in Appliance Care
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Fixify leverages cutting-edge technology to provide unparalleled service efficiency and customer satisfaction.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <Card key={solution.title} className="text-center transition-transform hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="items-center">
                <div className="rounded-full bg-secondary p-4">{solution.icon}</div>
                <CardTitle className="font-headline mt-4">{solution.title}</CardTitle>
                <CardDescription className="mt-2">{solution.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
