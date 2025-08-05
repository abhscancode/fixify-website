import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, Wrench, CalendarClock, Zap, Shield, Clock } from 'lucide-react';

const solutions = [
  {
    icon: <Bot className="h-8 w-8 text-white" />,
    title: 'AI-Powered Diagnostics',
    description: 'Advanced machine learning algorithms analyze appliance issues with 98% accuracy, ensuring technicians arrive fully prepared with the right tools and genuine parts.',
    features: ['Instant problem detection', 'Smart part recommendations', 'Reduced service time']
  },
  {
    icon: <Shield className="h-8 w-8 text-white" />,
    title: 'Predictive Maintenance',
    description: 'Our intelligent monitoring system forecasts potential failures weeks in advance, preventing costly breakdowns and extending appliance lifespan.',
    features: ['Early warning alerts', 'Performance optimization', 'Cost savings up to 40%']
  },
  {
    icon: <CalendarClock className="h-8 w-8 text-white" />,
    title: 'Smart Scheduling',
    description: 'Intelligent dispatching system matches certified technicians to your specific appliance brand and model, optimizing routes for faster service delivery.',
    features: ['Expert technician matching', 'Same-day availability', 'Real-time tracking']
  },
  {
    icon: <Clock className="h-8 w-8 text-white" />,
    title: 'Real-Time Updates',
    description: 'Stay informed throughout the entire service process with live notifications, technician location tracking, and instant completion confirmations.',
    features: ['Live service tracking', 'Direct technician chat', 'Digital service reports']
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative py-24 bg-gray-50 overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-50 rounded-full blur-2xl opacity-30"></div>
      </div>

      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center animate-in slide-in-from-bottom-4 duration-700">
          {/* Professional badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
            <Zap className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">Our Solutions</span>
          </div>

          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-gray-900 mb-6">
            Advanced Technology for
            <span className="block text-blue-600">Superior Service</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Fixify combines cutting-edge artificial intelligence with expert craftsmanship to deliver the most reliable and efficient appliance repair services in the industry.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, index) => (
            <Card 
              key={solution.title} 
              className="group relative bg-white border border-gray-200 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Subtle hover glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/20 group-hover:to-blue-600/20 rounded-lg blur transition-all duration-500"></div>
              
              <CardHeader className="relative p-8 text-center">
                {/* Professional icon container */}
                <div className="relative mx-auto w-16 h-16 rounded-xl bg-blue-600 group-hover:bg-blue-700 shadow-lg group-hover:shadow-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105">
                  {solution.icon}
                  {/* Subtle icon glow */}
                  <div className="absolute inset-0 rounded-xl bg-blue-600 blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                </div>
                
                <CardTitle className="font-headline text-xl text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-4">
                  {solution.title}
                </CardTitle>
                
                <CardDescription className="text-gray-600 leading-relaxed mb-6">
                  {solution.description}
                </CardDescription>

                {/* Feature list */}
                <div className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 group-hover:bg-blue-500 transition-colors duration-300"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Professional hover indicator */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-16 transition-all duration-300"></div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Professional stats section */}
        <div className="mt-24 animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-105 transition-transform duration-300">98%</div>
                <div className="text-sm text-gray-600">Diagnostic Accuracy</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-105 transition-transform duration-300">15K+</div>
                <div className="text-sm text-gray-600">Cities Covered</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-105 transition-transform duration-300">24/7</div>
                <div className="text-sm text-gray-600">Service Availability</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}