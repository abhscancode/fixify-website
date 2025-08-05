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
  DollarSign
} from 'lucide-react';
import Image from 'next/image';

const marketStats = [
  {
    icon: <DollarSign className="h-8 w-8 text-white" />,
    title: '$5B+ Market Opportunity',
    description: 'The Indian field services market represents a massive growth opportunity with increasing digitization.',
    stat: '$5B+',
    label: 'Market Size'
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-white" />,
    title: 'Rapid Industry Growth',
    description: 'Field services sector experiencing unprecedented growth driven by e-commerce and digital transformation.',
    stat: '35%',
    label: 'Annual Growth'
  },
  {
    icon: <Users className="h-8 w-8 text-white" />,
    title: 'Gig Economy Expansion',
    description: 'Major OEMs and enterprises rapidly adopting flexible gig workforce models for efficiency.',
    stat: '2M+',
    label: 'Gig Workers'
  },
];

const companyMetrics = [
  { number: '100+', label: 'Enterprise Clients', description: 'Trusted by industry leaders like Flipkart, Livpure, and Voltas' },
  { number: '50K+', label: 'Verified Technicians', description: 'Largest network of skilled professionals across India' },
  { number: '15K+', label: 'PIN Codes Covered', description: 'Unmatched geographical reach including rural areas' },
  { number: '1K+', label: 'Daily Tasks', description: 'High-volume service fulfillment with consistent quality' },
];

const competitiveAdvantages = [
  {
    icon: <Brain className="h-6 w-6 text-blue-600" />,
    title: 'AI-Powered Efficiency',
    description: 'Advanced algorithms ensure optimal technician matching and resource allocation for superior service delivery.'
  },
  {
    icon: <MapPin className="h-6 w-6 text-blue-600" />,
    title: 'Unmatched Coverage',
    description: 'Comprehensive reach across urban and rural India, bridging critical service gaps in underserved regions.'
  },
  {
    icon: <Shield className="h-6 w-6 text-blue-600" />,
    title: 'Quality Assurance',
    description: 'Rigorous SLA tracking and performance monitoring ensure consistent, high-quality service delivery.'
  },
  {
    icon: <Clock className="h-6 w-6 text-blue-600" />,
    title: 'Scalable Operations',
    description: 'Flexible cost model reduces operational overhead while maintaining service excellence at scale.'
  },
  {
    icon: <Target className="h-6 w-6 text-blue-600" />,
    title: 'Strategic Partnerships',
    description: 'Strong relationships with major brands and enterprises driving sustainable growth and expansion.'
  },
  {
    icon: <Award className="h-6 w-6 text-blue-600" />,
    title: 'Industry Recognition',
    description: 'Proven track record with high NPS scores and industry recognition for innovation and service quality.'
  },
];

const revenueStreams = [
  {
    title: 'Service Commissions',
    description: 'Revenue from every completed service task across our platform.',
    percentage: '40%',
    icon: <Zap className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Enterprise Subscriptions',
    description: 'Monthly and annual subscription fees from high-volume clients.',
    percentage: '30%',
    icon: <Building2 className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Value-Added Services',
    description: 'Training programs, certifications, and premium service tiers.',
    percentage: '20%',
    icon: <Award className="h-5 w-5 text-blue-600" />
  },
  {
    title: 'Warranty & AMC',
    description: 'Annual maintenance contracts and warranty fulfillment services.',
    percentage: '10%',
    icon: <Shield className="h-5 w-5 text-blue-600" />
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 bg-gray-50 overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-100 rounded-full blur-2xl opacity-20"></div>
      </div>

      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="container relative mx-auto max-w-7xl px-4 space-y-24">
        
        {/* Market Opportunity Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
              <TrendingUp className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">Market Opportunity</span>
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-gray-900 mb-6">
              Massive Market
              <span className="block text-blue-600">Ready for Disruption</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              The Indian field services market presents unprecedented opportunities driven by digital transformation and changing consumer expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {marketStats.map((item, index) => (
              <Card 
                key={item.title} 
                className="group relative bg-white border border-gray-200 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/20 group-hover:to-blue-600/20 rounded-lg blur transition-all duration-500"></div>
                
                <CardHeader className="relative text-center p-8">
                  <div className="relative mx-auto w-16 h-16 rounded-xl bg-blue-600 group-hover:bg-blue-700 shadow-lg group-hover:shadow-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105">
                    {item.icon}
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{item.stat}</div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                  </div>
                  
                  <CardTitle className="font-headline text-xl text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-4">
                    {item.title}
                  </CardTitle>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Metrics Section */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 lg:p-12">
            <div className="text-center mb-12">
              <h3 className="font-headline text-2xl font-bold text-gray-900 mb-4">
                Proven Track Record
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our growth metrics demonstrate strong market validation and sustainable business momentum across India.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyMetrics.map((metric, index) => (
                <div 
                  key={index} 
                  className="group text-center animate-in slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-105 transition-transform duration-300">
                    {metric.number}
                  </div>
                  <div className="font-semibold text-gray-900 mb-2">{metric.label}</div>
                  <div className="text-sm text-gray-600 leading-relaxed">{metric.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Success Story with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-in slide-in-from-bottom-4 duration-700 delay-300">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
              <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">Our Impact</span>
            </div>
            
            <h3 className="font-headline text-3xl font-bold text-gray-900 mb-6">
              Transforming India's
              <span className="block text-blue-600">Service Landscape</span>
            </h3>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              From small residential repairs to large-scale commercial operations, Fixify has revolutionized how field services are delivered across India. Our technology-driven approach ensures consistent quality and customer satisfaction.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                <span className="text-gray-700">Trusted by 100+ enterprise clients including Fortune 500 companies</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                <span className="text-gray-700">Network of 50,000+ verified and trained technicians</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                <span className="text-gray-700">Coverage across 15,000+ PIN codes nationwide</span>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-4 bg-blue-100 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative bg-white rounded-xl p-2 shadow-xl border border-gray-100">
              <Image
                src="/images/fix7.jpg"
                alt="Fixify service operations"
                width={600}
                height={400}
                className="rounded-lg object-cover shadow-lg group-hover:scale-[1.02] transition-transform duration-500"
                data-ai-hint="field service operations"
              />
              
              <div className="absolute -top-3 -left-3 bg-white border-2 border-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">Industry Leader</div>
              </div>
              
              <div className="absolute -bottom-3 -right-3 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">Nationwide Coverage</div>
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-400">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
              <Target className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-700">Competitive Edge</span>
            </div>
            <h3 className="font-headline text-3xl font-bold text-gray-900 mb-6">
              Why We're Leading
              <span className="block text-blue-600">the Market</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {competitiveAdvantages.map((advantage, index) => (
              <Card 
                key={index} 
                className="group bg-white border border-gray-200 hover:border-blue-200 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg animate-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 group-hover:bg-blue-200 flex items-center justify-center transition-colors duration-300">
                    {advantage.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {advantage.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Revenue Model */}
        <div className="animate-in slide-in-from-bottom-4 duration-700 delay-500">
          <div className="bg-blue-600 rounded-2xl p-8 lg:p-12 text-white">
            <div className="text-center mb-12">
              <h3 className="font-headline text-2xl font-bold mb-4">
                Diversified Revenue Streams
              </h3>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Our multi-faceted business model ensures sustainable growth and profitability across market cycles.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {revenueStreams.map((stream, index) => (
                <div 
                  key={index} 
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 animate-in slide-in-from-bottom-4 duration-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {stream.icon}
                    <span className="text-2xl font-bold">{stream.percentage}</span>
                  </div>
                  <h4 className="font-semibold mb-2">{stream.title}</h4>
                  <p className="text-sm text-blue-100 leading-relaxed">{stream.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}