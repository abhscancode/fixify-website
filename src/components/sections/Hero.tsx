import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-white overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Minimal grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      
      <div className="container relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 md:grid-cols-2 md:py-32 lg:gap-20 items-center min-h-screen">
        <div className="flex flex-col items-start justify-center text-center md:text-left space-y-8 animate-in slide-in-from-bottom-4 duration-700">
          {/* Professional badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 shadow-sm">
            <Zap className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-700">AI-Powered Solutions</span>
          </div>
          
          {/* Clean heading */}
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-gray-900 leading-tight">
            Smarter Appliance Care,
            <br />
            <span className="text-blue-600">Powered by AI</span>
          </h1>
          
          <p className="text-lg text-gray-600 md:text-xl max-w-lg leading-relaxed">
            Fixify combines expert field service with advanced AI to deliver fast, reliable, and predictive appliance repairs. Experience the future of home and business maintenance today.
          </p>
          
          {/* Clean feature indicators */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>24/7 Service</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Guaranteed Work</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Star className="w-4 h-4 text-blue-600" />
              <span>5-Star Rated</span>
            </div>
          </div>
          
          {/* Professional CTA buttons */}
          <div className="flex w-full flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 border-0"
            >
              Schedule a Service
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
            >
              Learn More
            </Button>
          </div>
        </div>
        
        {/* Professional image section */}
        <div className="flex items-center justify-center relative animate-in slide-in-from-right-4 duration-700 delay-200">
          <div className="relative group">
            {/* Subtle shadow effect */}
            <div className="absolute -inset-4 bg-blue-100 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            
            {/* Clean image container */}
            <div className="relative bg-white rounded-xl p-2 shadow-xl border border-gray-100">
              <Image
                src="/images/fix2.jpg"
                alt="Technician repairing an appliance"
                width={600}
                height={400}
                className="rounded-lg object-cover shadow-lg group-hover:scale-[1.02] transition-transform duration-500"
                data-ai-hint="appliance repair technician"
              />
              
              {/* Professional floating indicators */}
              <div className="absolute -top-3 -left-3 bg-white border-2 border-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">98% Success Rate</div>
              </div>
              
              <div className="absolute -bottom-3 -right-3 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">AI Diagnostics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Clean bottom section */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
    </section>
  );
}